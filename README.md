# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
#   w 3

run => npm run dev

# how to work
This project includes a list of countries with the ability to search by name and filter by region, as well as sort countries by population in both descending and ascending order.
It also has the ability to add and remove a country from the list of favorites. The information displayed for each country includes the flag, name, region name along with its population, and also whether the country is on the list of favorites or not.

#api
All countries:
https://restcountries.com/v3.1/all?fields=name,flags,region,population,flag
Search by name:
https://restcountries.com/v3.1/name/{name}
Filter by region:
https://restcountries.com/v3.1/region/{region}

 
 