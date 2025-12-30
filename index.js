#!/usr/bin/env node
// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const chalk = require('chalk');
const { program } = require('commander');

program
    .version('1.0.0')
    .argument('<file>', 'Markdown file to convert')
    .option('-o, --output <file>', 'Output HTML file', 'index.html')
    .option('-t, --title <text>', 'Page title', 'Awesome List')
    .action((file, options) => {
        run(file, options);
    });

program.parse(process.argv);

function run(filePath, options) {
    const fullPath = path.resolve(process.cwd(), filePath);
    const outputPath = path.resolve(process.cwd(), options.output);

    if (!fs.existsSync(fullPath)) {
        console.error(chalk.red(`File not found: ${fullPath}`));
        process.exit(1);
    }

    console.log(chalk.blue(`Converting ${fullPath}...`));
    const markdown = fs.readFileSync(fullPath, 'utf8');
    const htmlContent = marked(markdown);

    const template = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${options.title}</title>
    <style>
        :root {
            --bg-color: #f6f8fa;
            --container-bg: #fff;
            --text-color: #24292f;
            --link-color: #0969da;
            --border-color: #d0d7de;
        }
        @media (prefers-color-scheme: dark) {
            :root {
                --bg-color: #0d1117;
                --container-bg: #161b22;
                --text-color: #c9d1d9;
                --link-color: #58a6ff;
                --border-color: #30363d;
            }
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
            background-color: var(--bg-color);
            color: var(--text-color);
            line-height: 1.6;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: var(--container-bg);
            padding: 40px;
            border: 1px solid var(--border-color);
            border-radius: 6px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.12);
        }
        a { color: var(--link-color); text-decoration: none; }
        a:hover { text-decoration: underline; }
        h1, h2, h3 { margin-top: 24px; margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 0.3em; }
        h1 { font-size: 2em; }
        h2 { font-size: 1.5em; }
        ul { padding-left: 2em; }
        code { background: rgba(175,184,193,0.2); padding: 0.2em 0.4em; border-radius: 6px; font-family: ui-monospace,SFMono-Regular,SF Mono,Menlo,Consolas,Liberation Mono,monospace; }
        
        #search-container { margin-bottom: 20px; }
        #search-input {
            width: 100%;
            padding: 10px;
            font-size: 16px;
            border: 1px solid var(--border-color);
            border-radius: 6px;
            background: var(--container-bg);
            color: var(--text-color);
        }
    </style>
</head>
<body>
    <div class="container">
        <div id="search-container">
            <input type="text" id="search-input" placeholder="Search items..." onkeyup="filterList()">
        </div>
        <div id="content">
            ${htmlContent}
        </div>
    </div>
    <script>
        function filterList() {
            const input = document.getElementById('search-input');
            const filter = input.value.toUpperCase();
            const lis = document.getElementsByTagName('li');

            for (let i = 0; i < lis.length; i++) {
                const txtValue = lis[i].textContent || lis[i].innerText;
                if (txtValue.toUpperCase().indexOf(filter) > -1) {
                    lis[i].style.display = "";
                } else {
                    lis[i].style.display = "none";
                }
            }
        }
    </script>
</body>
</html>`;

    fs.writeFileSync(outputPath, template);
    console.log(chalk.green(`Website generated at: ${outputPath}`));
}

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
