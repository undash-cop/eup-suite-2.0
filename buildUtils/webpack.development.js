module.exports = {
	mode: 'development',
	devtool: 'inline-source-map',
	output: {
		filename: 'bundle.js',
		chunkFilename: 'bundle.[name].js',
	},
	module: {
		rules: [
			{
				test: /\.less$/,
				include: /(src)/,
				use: [
					{ loader: 'style-loader' },
					{ loader: 'css-loader' },
					{
						loader: 'less-loader',
						options: {
							lessOptions: {
								javascriptEnabled: true,
							},
						},
					},
				],
			},
			{
				test: /\.css$/,
				use: ['style-loader', 'css-loader'],
			},
		],
	},
	devServer: {
		compress: true,
		historyApiFallback: true,
		port: 3000,
		client: {
			overlay: false,
			progress: true,
		},
	},
};
