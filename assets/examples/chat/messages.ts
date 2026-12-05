export const messages = [
    {
        text: 'Hello, how are you? This should be a very long message so that we can test how it fit into the screen.',
        reply: false,
        date: new Date(),
        user: {
            name: 'John Doe',
            avatar: 'assets/showcase/people/noah-davis.webp'
        }
    },
    {
        text: 'Hello, how are you? This should be a very long message so that we can test how it fit into the screen.',
        reply: true,
        date: new Date(),
        user: {
            name: 'John Doe',
            avatar: 'assets/showcase/people/noah-davis.webp'
        }
    },
    {
        text: 'Hello, how are you?',
        reply: false,
        date: new Date(),
        user: {
            name: 'John Doe',
            avatar: ''
        }
    },
    {
        text: 'Hey looks at that pic I just found!',
        reply: false,
        date: new Date(),
        type: 'file',
        files: [
            {
                url: 'assets/showcase/stay/cabin-deck.webp',
                type: 'image/webp',
                icon: false
            }
        ],
        user: {
            name: 'John Doe',
            avatar: ''
        }
    },
    {
        text: 'What do you mean by that?',
        reply: false,
        date: new Date(),
        type: 'quote',
        quote: 'Hello, how are you? This should be a very long message so that we can test how it fit into the screen.',
        user: {
            name: 'John Doe',
            avatar: ''
        }
    },
    {
        text: 'Attached is an archive I mentioned',
        reply: true,
        date: new Date(),
        type: 'file',
        files: [
            {
                url: '#',
                icon: 'file-text-outline'
            }
        ],
        user: {
            name: 'John Doe',
            avatar: ''
        }
    },
    {
        text: 'Meet me there',
        reply: false,
        date: new Date(),
        type: 'map',
        latitude: 40.714728,
        longitude: -73.998672,
        user: {
            name: 'John Doe',
            avatar: ''
        }
    }
]
