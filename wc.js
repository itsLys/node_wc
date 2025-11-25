const	fs = require('fs');
const { type } = require('os');
const 	args = process.argv.slice(2);

let		totalLines = 0;
let 	totalWords = 0;
let 	totalBytes = 0;

function resolveOpts(opt)
{
	if (typeof opt !== 'string')
		return null;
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

function wc(fileArr) {
	for (const i in fileArr) {
		const data = readFile(fileArr[i]);
		if (data == false)
			continue;
		const lines = data.split('\n').length - 1;
		const words = data.trim().split(/\s+/).length - 1;
		const bytes = Buffer.byteLength(data, 'utf8');
		process.stdout.write(` ${lines} ${words} ${bytes} ${fileArr[i]}\n`);
		totalLines += lines;
		totalWords += words;
		totalBytes += bytes;
	}
}
wc(args);
process.stdout.write(` ${totalLines} ${totalWords} ${totalBytes} total\n`);
