const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const publicFolder = path.join(
    __dirname,
    'public'
);

const fanartFolder = path.join(
    publicFolder,
    'assets',
    'fanart_section'
);

/* ==========================================
   STATIC FILES
========================================== */

app.use(
    express.static(publicFolder)
);

/* ==========================================
   HOME PAGE
========================================== */

app.get('/', (req, res) => {

    res.sendFile(
        path.join(
            publicFolder,
            'index.html'
        )
    );

});

/* ==========================================
   FANART API
========================================== */

app.get('/api/fanarts', (req, res) => {

    try {

        const fanarts = fs

            .readdirSync(fanartFolder)

            .filter(file =>
                file
                    .toLowerCase()
                    .endsWith('.png')
            )

            .map(file => {

                const baseName =
                    path.parse(file).name;

                const [
                    artistSection = '',
                    domain = '',
                    usernameSection = ''
                ] =
                    baseName
                        .replace(
                            'fanart_',
                            ''
                        )
                        .split('--');

                const artistNames =
                    artistSection.split('+');

                const usernames =
                    usernameSection.split('+');

                const artists =
                    artistNames.map(
                        (
                            name,
                            index
                        ) => ({

                            name:
                                `@${name}`,

                            link:
                                `https://${domain}/${usernames[index] || ''}`

                        })
                    );

                const descriptionPath =
                    path.join(
                        fanartFolder,
                        `${baseName}.txt`
                    );

                let description = '';

                if (
                    fs.existsSync(
                        descriptionPath
                    )
                ) {

                    description =
                        fs
                            .readFileSync(
                                descriptionPath,
                                'utf8'
                            )
                            .trim();

                }

                return {

                    file,

                    artists,

                    description

                };

            });

        res.json(fanarts);

    } catch (error) {

        console.error(
            'Fanart API Error:',
            error
        );

        res.status(500).json({
            error:
                'Failed to load fanarts.'
        });

    }

});

/* ==========================================
   START SERVER
========================================== */

app.listen(
    PORT,
    () => {

        console.log(
            `Server running on http://localhost:${PORT}`
        );

    }
);