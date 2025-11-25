const fs = require('fs');
const args = process.argv.slice(2);

const total = {
	lines: 0,
	words: 0,
	bytes: 0,
};

const opts = {
	opts: false,
	c: false,
	w: false,
	l: false,
}

function parseOpt(opt) {
	let i = 1;

	if (typeof opt !== 'string')
		return null;
	if (opt[0] != '-')
		return null;
	while (i < opt.length) {
		opts.opts = true;
		if (opts.hasOwnProperty(opt[i])) {
			opts[opt[i]] = true;
		} else {
			process.stderr.write(`Unknow option ${opt.slice(1)}`);
			process.exit(1);
		}
		i++;
	}
	return 1;
}

function parseOpts(args) {

	while (args[0]) {
		if (parseOpt(args[0])) {
			args.shift();
		} else {
			return;
		}
	}
}

function readFile(fileName) {
	if (fileName == false || typeof fileName !== 'string')
		return null;
	try {
		const data = fs.readFileSync(fileName, 'utf8');
		return data;
	} catch (err) {
		console.error('Error:', err);
		return null;
	}
}

function countData(data) {

	const lines = data.split('\n').length - 1;
	const words = data.trim().split(/\s+/).length - 1;
	const bytes = Buffer.byteLength(data, 'utf8');
	total.lines += lines;
	total.words += words;
	total.bytes += bytes;
	return {lines, words, bytes};
}

function printCount(count, fileName)
{
	if (opts.opts == false || opts.l == true)
		process.stdout.write(` ${count.lines}`);
	if (opts.opts == false || opts.w == true)
		process.stdout.write(` ${count.words}`);
	if (opts.opts == false || opts.c == true)
		process.stdout.write(` ${count.bytes}`);
	process.stdout.write(` ${fileName}\n`);
}

function wc(fileArr) {
	let i = 0;

	parseOpts(args);
	while (i < fileArr.length) {
		const data = readFile(fileArr[i]);
		if (data == null) {
			fileArr.shift();
			continue;
		}
		printCount(countData(data), fileArr[i]);
		i++;
	}
	return i;
}

if (wc(args) > 1)
	printCount(total, "total");
