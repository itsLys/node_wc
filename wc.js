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

function wc(fileArr) {
	let data;

	for (const i in fileArr) {
		(async () => {
			data = await readFile(fileArr[i]);
			process.stdout.write(String(data.split('\n').length - 1) + ' ');  // new lines
			process.stdout.write(String(data.trim().split(/\s+/).length - 1) + ' ');  // split by whitespaces
			process.stdout.write(String(Buffer.byteLength(data, 'utf8') + ' '));  // new lines
			process.stdout.write(fileArr[i] + '\n');  // new lines
		})();
	}
}

// TODO: add total
wc(args);
