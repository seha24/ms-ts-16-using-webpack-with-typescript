const path = require('path');

module.exports = {
  mode: 'production', // Enables minification and optimization
  entry: './src/app.ts',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true, // Modern Webpack 5 way to wipe the dist folder
  },
  devtool: false, // Disables source maps for a tiny file size
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
};
