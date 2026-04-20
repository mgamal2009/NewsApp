# News Feed App

## Setup

```bash
npm install
cd ios && pod install && cd ..
npx react-native run-ios
# or
npx react-native run-android
```

## Architecture

Feature-based folder structure. Each screen owns its co-located logic.

**State management: Zustand**
Chosen over Redux Toolkit because the app has two isolated stores (stories, bookmarks) with no cross-slice dependencies. Zustand eliminates RTK boilerplate while remaining fully TypeScript-safe. RTK would be preferred if the app scaled to 10+ slices with complex middleware needs.

**Bookmark persistence: AsyncStorage**
Bookmarks are a small, infrequently-written JSON blob. AsyncStorage is sufficient and ships with React Native Community. MMKV would be the upgrade path for heavier workloads.

**Scroll restoration**
`FlatList` scroll offset is saved to the Zustand store on every scroll event (throttled to 16ms) and restored via `scrollToOffset` on the `focus` event.

## Trade-offs

- `getItemLayout` assumes fixed item height (90px). Variable-height items would require a `CellRendererComponent` approach.
- Favicon images are fetched from Google's CDN — they may be blocked in some network environments.
- Bookmarks tab badge count re-renders the tab bar on every bookmark change; acceptable at this scale.

## Q1 — Bridge vs JSI

The old Bridge is like sending text messages back and forth between JavaScript and the phone's native code. It turns everything into JSON strings, which is slow and can get "clogged" during heavy animations. JSI (JavaScript Interface) changes this by letting JavaScript talk directly to C++ code. This means functions can run instantly (synchronously), and we don't have to wait for messages to finish sending. It makes the app feel much smoother and faster

## Q2 — Diagnosing a Janky FlatList

If a list is lagging, I first check if the items are re-rendering too much using tools like Flipper. To fix it:

    Use React.memo so items only update if their data actually changes.
    Make sure the keyExtractor uses unique IDs, not just array indexes.
    If all rows have the same height, use getItemLayout to skip the "measuring" step.
    Avoid creating new functions or objects inside the renderItem (use useCallback).
    Use FastImage to handle images better so they don't slow down the scrolling.

## Q3 — useCallback and useMemo

Use them when you actually have a performance problem, not "just because."

    useCallback: Great for functions you pass into memoized components (like renderItem in a list). It keeps the function reference the same so the child doesn't re-render for no reason.
    useMemo: Good for heavy math or filtering long lists.
    Don’t use it for simple things like items.length. Checking if the dependencies changed actually takes more effort for the phone than just checking the length of an array.

## Q4 — State Management Decision

For a medium-sized app (12 screens), I’d go with Zustand.

    Why not Context? Context is easy but can be a headache because it re-renders everything every time one small thing changes.
    Why not Redux? Redux is powerful but has a lot of "boilerplate" (extra code) that makes it feel slow to develop with.
    Zustand is the middle ground. It’s super easy to set up, it’s fast because it only updates the components that need the data, and it keeps the code clean.

## Q5 — Offline-First Strategy

The goal is to make the app work even without Wi-Fi:

Detection: Use NetInfo to see if the user is online.
Caching: When the app gets data from the internet, save it locally (using something like MMKV or AsyncStorage).
Show "Stale" Data: When the user opens the app, show the saved data immediately while trying to fetch new data in the background.
Queuing: If the user tries to "like" a post while offline, save that action in a queue and send it to the server once they have a signal again.
