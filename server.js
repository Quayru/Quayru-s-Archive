const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const PORT = 3000;

app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'index.html')
    );
});

app.get('/api/fanarts', (req, res) => {

    try {

        const folder = path.join(
            __dirname,
            'assets',
            'fanart_section'
        );

        const files = fs.readdirSync(folder);

        const fanarts = files
            .filter(file =>
                file.toLowerCase().endsWith('.png')
            )
            .map(file => {

                const name =
                    file.replace('.png', '');

                const parts =
                    name.replace('fanart_', '')
                        .split('--');

                const artistNames =
                    (parts[0] || '')
                        .split('+');

                const domain =
                    parts[1] || '';

                const usernames =
                    (parts[2] || '')
                        .split('+');

                const artists = artistNames.map(
                    (name, index) => ({

                        name: '@' + name,

                        link:
                            `https://${domain}/${usernames[index] || ''}`

                    })
                );

                return {

                    file,

                    artists

                };

            });

        res.json(fanarts);

    } catch (error) {

        console.error(
            'Fanart API Error:',
            error
        );

        res.status(500).json({
            error: 'Failed to load fanarts.'
        });

    }

});

app.listen(PORT, () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});