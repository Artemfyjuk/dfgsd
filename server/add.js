const express = require('express');
const app = express();

const engine = require('ejs-mate');
app.engine('ejs', engine);

app.set('view engine', 'ejs');
app.use(express.static('pablic'));

const posts = [
    {id: 1, title: 'Превый пост', content: 'длиное описание поста', img: 'https://i.pinimg.com/736x/80/14/98/801498f86177f8c719393df79591cc23.jpg'},
    {id: 2, title: 'Превый пост', content: 'длиное описание поста', img: 'https://png.pngtree.com/thumb_back/fh260/background/20250407/pngtree-a-samurai-in-full-armor-standing-red-leaves-gloomy-atmosphere-image_17177288.jpg'},
    {id: 3, title: 'Превый пост', content: 'длиное описание поста', img: 'https://cdn.shopify.com/s/files/1/0657/3100/2634/files/papier-peint-samourai-silhouette-majestueuse-dans-un-paysage-hivernal_27e785c6-e58a-4e1f-a4ba-74a179be2126.png?v=1744534714'}
]
app.get('/', (req, res) => {

    res.render('index', {posts: posts})
})

app.get('/view/:id', (req, res) =>{
    const postId = req.params.id;
    const post = posts.find(post => post.id == postId)
    res.render('view', { post });
})

app.get('/add-post', (req, res) => {
    res.render('form');
})


app.listen(3000, () => {
    console.log('Сервер запушен порт 3000');
})
