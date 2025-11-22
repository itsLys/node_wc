const fs = require('fs').promises;
const args = process.argv.slice(2);

async function readFile(fileName) {
	if (fileName == false || typeof fileName !== 'string')
		return null;
	try {
		const data = await fs.readFile(fileName, 'utf8');
		return data;
	} catch (err) {
		console.error('Error:', err);
		return null;
	}
}

async function wc(fileArr) {
	for (const i in fileArr) {
		const data = await readFile(fileArr[i]);
		if (data == false)
			continue;
		const lines = data (data.split('\n').length - 1);
		const words = data.trim().split(/\s+/).length - 1;
		const bytes = Buffer.byteLength(data, 'utf8');
		process.stdout.write(`${lines} ${words} ${bytes} ${file}\n`);
	}
}

// TODO: add total
wc(args);
