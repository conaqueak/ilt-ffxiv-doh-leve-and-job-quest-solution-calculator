const path = require('path');
const ESLintPlugin = require('eslint-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");

module.exports = (env, argv) => {
	const prod = argv && argv.mode === 'production';
	return {
		// mode: prod ? 'production' : 'development',
		mode: 'production',
		entry: {
			main: {
				import: './src/index.tsx'
			}
		},
		output: {
			path: path.resolve(__dirname, 'dist'),
			filename: prod ? 'static/js/[name].[contenthash].js' : 'static/js/[name].bundle.js',
			chunkFilename: prod ? 'static/js/[name].[contenthash].js' : 'static/js/[name].bundle.js',
			hashDigestLength: 10,
			clean: true,
			// globalObject: 'this' // for webworker
		},
		module: {
			rules: [
				{
					oneOf: [
						// {
						//     test: /\.worker\.ts$/,
						//     use: [
						//         {
						//             loader: 'worker-loader',
						//             options: {
						//                 filename: '[name].[fullhash:8].js',
						//                 inline: 'no-fallback',
						//                 // fallback: false,
						//                 // publicPath: 'static/js/'
						//             }
						//         }
						//     ]
						// },
						{
							test: /\.js$/,
							exclude: /node_modules/
						},
						{
							test: /\.tsx?$/,
							use: [
								{
									loader: 'ts-loader'
								}
							]
						},
						{
							test: /\.css$/,
							use: [
								MiniCssExtractPlugin.loader,
								"css-loader"
							],
						},
						{
							test: /\.s[ac]ss$/,
							use: [
								// 将 JS 字符串生成为 style 节点
								MiniCssExtractPlugin.loader,
								// 将 CSS 转化成 CommonJS 模块
								'css-loader',
								// 将 Sass 编译成 CSS
								'sass-loader',
							],
							generator: {
								filename: './static/css/[fullhash:10][ext][query]'
							}
						},
						{
							test: /\.(png|jpe?g|gif|webp)$/,
							type: 'asset',
							generator: {
								filename: './static/image/[fullhash:10][ext][query]'
							}
						}
					]
				}
			],
		},
		plugins: [
			new ESLintPlugin({
				context: path.resolve(__dirname, 'src'),
				cache: true,
				cacheLocation: path.resolve(__dirname, 'node_modules', '.cache', 'eslintcache')
			}),
			new HtmlWebpackPlugin({
				template: path.resolve(__dirname, 'public/index.html'),
				chunks: ['main']
			}),
			new MiniCssExtractPlugin({
				filename: 'static/css/main.[fullhash].css',
				chunkFilename: 'static/css/chunk.[fullhash].css'
			})
		],
		optimization: {
			minimize: true,
			minimizer: [
				new CssMinimizerPlugin(),
				new TerserPlugin({
					extractComments: false, // 禁止输出 React 版权文件
					terserOptions: {
						format: {
							comments: false
						}
					}
				})
			],
			splitChunks: {
				chunks: "all",
				// cacheGroups: {
				//     default: {
				//         minSize: 0,
				//         minChunks: 2,
				//         priority: -20,
				//         reuseExistingChunk: true
				//     }
				// }
			}
		},
		// devtool: prod ? 'source-map' : 'cheap-module-source-map',
		resolve: {
			extensions: ['.ts', '.tsx', '.js']
		},
		performance: {
			hints: false,
		},
		devServer: {
			host: 'localhost',
			port: '3000',
			open: false,
			hot: false,
		}
	}
};