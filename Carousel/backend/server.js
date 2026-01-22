import express from "express";
import cors from "cors"

const app = express();

app.use(cors());
app.use(express.json());

let reviews = [
    {
        "profile_url": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVvcGxlfGVufDB8fDB8fHww",
        "profile_name": "Sarah Johnson",
        "role": "Senior Software Engineer",
        "about": "Amazing product! It completely transformed how our team manages projects. The intuitive interface and powerful features make daily tasks so much easier. Highly recommend to anyone looking for a reliable solution."
    },
    {
        "profile_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D",
        "profile_name": "Michael Chen",
        "role": "Product Manager",
        "about": "I've been using this for 6 months now and it's been a game-changer. The customer support is exceptional and they're always adding new features based on user feedback. Worth every penny!"
    },
    {
        "profile_url": "https://plus.unsplash.com/premium_photo-1669703777437-27602d656c27?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D",
        "profile_name": "Emily Rodriguez",
        "role": "UX Designer",
        "about": "The design is clean and modern. Everything feels well-thought-out and the learning curve is minimal. My entire team was up and running within a day. Love the attention to detail!"
    },
    {
        "profile_url": "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D",
        "profile_name": "David Williams",
        "role": "Marketing Director",
        "about": "Best decision we made this year! It streamlined our workflow and improved team collaboration significantly. The analytics dashboard gives us insights we never had before. 5 stars!"
    },
    {
        "profile_url": "https://plus.unsplash.com/premium_photo-1673957923985-b814a9dbc03d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D",
        "profile_name": "Jessica Brown",
        "role": "Freelance Consultant",
        "about": "As someone who works with multiple clients, this tool has been invaluable. It's flexible, powerful, and saves me hours every week. The mobile app is fantastic too. Couldn't imagine working without it now."
    }
];

app.get('/', (_, res) => {
    res.send("Hello!Welcome To API-Services,Fetch Your needs!");
})

app.get('/reviews', (_, res) => {
    return res.json(reviews);
})


app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`)
})
