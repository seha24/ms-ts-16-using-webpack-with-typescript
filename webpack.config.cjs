const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/app.ts',

  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/dist/',
    clean: true, // Replaces CleanWebpackPlugin
  },
  devtool: 'inline-source-map',

  devServer: {
    static: [
      {
        directory: path.join(__dirname, './'),
      },
    ],
  },

  module: {
    rules: [
      {
        test: /\.ts$/,
        exclude: /node_modules/,
        use: {
          loader: 'ts-loader',
        },
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
};
