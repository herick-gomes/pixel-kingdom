const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));

function styles() {
    return gulp
        .src('./src/styles/main.scss')
        .pipe(
            sass({
                outputStyle: 'compressed'
            }).on('error', sass.logError)
        )
        .pipe(gulp.dest('./dist/css'));
}

function watchFiles() {
    gulp.watch(
        './src/styles/**/*.scss',
        styles
    );
}

exports.styles = styles;
exports.watch = watchFiles;
exports.default = styles;