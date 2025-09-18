const gulp = require('gulp');
const zip= require('gulp-zip');
const clean = require('gulp-clean')
let projectName = require('./build/getProjectName')
let fs = require('graceful-fs')
let zipName = fs.readFileSync('./projectName/data.txt','utf8')

gulp.task('clean', () =>
  gulp.src('dist',{read:false})
    .pipe(clean())
);
gulp.task('cleanAppShare', () =>
  gulp.src('appShareCode',{read:false})
    .pipe(clean())
);
gulp.task('move',['clean','cleanAppShare'], () => 
  gulp.src(`${projectName}/**/*`)
    .pipe(gulp.dest(`./dist/${zipName}/${zipName}/`))
)

gulp.task('default', ['move'], () =>
  gulp.src(`dist/${zipName}/**/*`)
    .pipe(zip(`${zipName}.izip`))
    .pipe(gulp.dest(`./dist`))
);

