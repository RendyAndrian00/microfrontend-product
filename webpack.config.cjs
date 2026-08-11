const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  mode: "development",

  entry: "./src/index.jsx",
  target: ["web", "es2017"],

  devServer: {
    port: 5174,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },

    historyApiFallback: true,
    hot: true,
  },

  output: {
    publicPath: "auto",
    clean: true,
  },

  resolve: {
    extensions: [".js", ".jsx"],
  },

  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
        },
      },
    ],
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "productsModule",

      filename: "remoteEntry.js",
      // library: {
      //   type: "var",
      //   name: "productsModule",
      // },
      remotes: {
        host: "host@http://localhost:3000/remoteEntry.js",
      },
      exposes: {
        "./Products": "./src/App.jsx",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "17.0.2",
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "17.0.2",
        },

        redux: { singleton: true },
        "react-redux": {
          singleton: true,
          requiredVersion: "7.2.2",
        },

        "react-router-dom": {
          singleton: true,
          requiredVersion: "5.2.0",
        },
        'react-bootstrap-table-next': { singleton: true },
        'react-bootstrap-table2-paginator': { singleton: true },
        'formik': { singleton: true },
        "@reduxjs/toolkit": { singleton: true },
      },
    }),

    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
};
