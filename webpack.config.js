const webpack = require('webpack');
const { merge } = require('webpack-merge');
const path = require('path');

const CopyWebpackPlugin = require('copy-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

const modeConfig = (mode) => require(`./buildUtils/webpack.${mode}`);

const getIncludeDirs = () => [path.join(__dirname, 'src')];

const getPlugins = (analyse) => {
	const plugins = [
		new CleanWebpackPlugin(),
		new HtmlWebpackPlugin({
			filename: 'index.html',
			template: './public/index.html',
		}),
		new CopyWebpackPlugin({
			patterns: [
				'svg',
				'custom',
				'manifest.json',
				'robots.txt',
				// 'dash.all.debug.js',
			].map((file) => ({
				from: path.join(__dirname, `public/${file}`),
				to: path.join(__dirname, `dist/${file}`),
			})),
		}),
		new webpack.EnvironmentPlugin({ REDUX_LOGGING: false }),
		// ___ANTD___ specific
		new webpack.ContextReplacementPlugin(/moment[/\\]locale$/, /es-us/),
		// new InjectManifest({
		// 	swSrc: './src/service-worker.js',
		// 	swDest: 'service-worker.js',
		// 	dontCacheBustURLsMatching: /\.[0-9a-f]{8}\./,
		// 	exclude: [/\.map$/, /document-manifest\.json$/, /LICENSE/, /custom/gm],
		// 	// Bump up the default maximum size (2mb) that's precached,
		// 	// to make lazy-loading failure scenarios less likely.
		// 	// See https://github.com/cra-template/pwa/issues/13#issuecomment-722667270
		// 	maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
		// }),
	];

	if (analyse) {
		plugins.push(new BundleAnalyzerPlugin());
	}
	return plugins;
};

module.exports = (props) => {
	let mode = 'production';
	if (props && props.development) {
		mode = 'development';
	}

	return merge(
		{
			entry: path.join(__dirname, 'src/index.tsx'),
			output: {
				path: path.join(__dirname, '/dist'),
			},
			module: {
				rules: [
					{
						test: /\.m?js$/,
						include: getIncludeDirs(),
						exclude: /(node_modules)/,
						loader: 'babel-loader',
					},
					{
						test: /\.m?js$/,
						resolve: {
							fullySpecified: false,
						},
					},
					{
						test: /\.(svg|jpg|gif)$/,
						exclude: /(node_modules)/,
						use: 'file-loader',
					},
					{
						test: /\.(ts|tsx)$/,
						include: getIncludeDirs(),
						loader: 'ts-loader',
					},
					{
						test: /\.(png)(\?v=[a-z0-9]\.[a-z0-9]\.[a-z0-9])?$/,
						use: 'url-loader?limit=100000',
					},
					{
						test: /\.(woff|woff2|ttf|eot)$/,
						use: 'file-loader?name=fonts/[name].[ext]!static',
					},
				],
			},
			plugins: getPlugins(props.analyze),
			resolve: {
				alias: {
					'app-ui': path.resolve(__dirname, 'src/'),
					components: path.resolve(__dirname, 'src/components/'),
					pages: path.resolve(__dirname, 'src/pages/'),
					hooks: path.resolve(__dirname, 'src/hooks/'),
					lib: path.resolve(__dirname, 'src/lib/'),
					styles: path.resolve(__dirname, 'src/styles/'),
					utils: path.resolve(__dirname, 'src/utils/'),
					logics: path.resolve(__dirname, 'src/logic/'),
					client: path.resolve(__dirname, 'src/client/'),
					config: path.resolve(__dirname, 'src/config/'),
					store: path.resolve(__dirname, 'src/store/'),
				},
				extensions: ['.tsx', '.ts', '.js', '.json', '.svg', '.eot', '.woff2', '.woff', '.ttf'],
			},
			target: ['web', 'es5'],
		},
		modeConfig(mode),
	);
};
