const {merge} = require('webpack-merge');
//write  common.js to merge and write in both dev and prod.js
const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('node:path');
const commonConfig = require('./webpack.common');

const devConfig = {
mode: 'development',
devServer: {
port:8081,
historyApiFallback: {
index:'index.html',
},
},
plugins: [
  new HtmlWebpackPlugin({
        template: './public/index.html',
  })
]
}

module.exports = merge(commonConfig, devConfig);