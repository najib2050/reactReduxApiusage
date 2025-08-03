# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



------------------------------------------------------------------------
configureStore() will 
                  1: call combineReducer()
                  2:Add the thunk middleware and called applyMiddleware
                  3:automatically add more middleware to check for common mistakes like accidentally mutating the state in development
                  4:Automatically set up the Redux DevTools Extension connection
                  5:Call createStore to create a Redux store using that root reducer and those configuration options
_configureStore_ also offers an improved API and usage patterns compared to the original _createStore_ by accepting named fields for reducer, preloadedState, middleware, enhancers, and devtools, as well as much better TS type inference.

             _REDUCER_
--If reducer is a single function, it will be directly used as the root reducer for the store.
--If it is an object of slice reducers, like {users : usersReducer, posts : postsReducer}, -> configureStore will automatically create the root reducer by passing this object to the Redux combineReducers utility.

              _middlware_
--A callback which will receive getDefaultMiddleware as its argument, and should return a middleware array.
--If this option is provided, it should return all the middleware functions you want added to the store. configureStore will automatically pass those to _applyMiddleware_.
--If not provided, configureStore will call getDefaultMiddleware and use the array of middleware functions it returns.
-0-npm install -g json-server