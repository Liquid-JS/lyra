// Every icon, each loaded the first time it's shown. Its own entry point, as a bundler makes a file of each icon for
// the app that imports it; an app that registers its own set with `provideNbIconSet` gets none.
export * from './icons-all'
export * from './generated/loaders'
