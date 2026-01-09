const path = require('path');
module.exports = {
    // devtool: 'eval-source-map',
    entry: ['./ts/LiveBPMN.ts'/*, "./css/BPMiNer.css", "./css/LiveBPMN.css"*/],
    mode: 'production', // Source maps are automatically enabled in 'development' mode (https://blog.jakoblind.no/debug-webpack-app-browser/)...
    module: {
        rules: [
            {
                test: /\.css$/i, use: ["style-loader", "css-loader"]
            },
            {
                use: 'ts-loader',
                exclude: [/node_modules/, path.resolve(__dirname, './TEST')]
            }
        ],
    },
    // optimization: {
    //     minimize: true // This is default in 'production' mode...
    // },
    output: {
        clean: true,
        filename: 'LiveBPMN.js',
        path: path.resolve(__dirname, 'prod'),
    },
    resolve: {
        extensions: [".ts", ".js"]
        // modules: ['node_modules', 'X'] // Places to look for modules...
    }
};
