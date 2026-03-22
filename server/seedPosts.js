require("dotenv").config();
const mongoose = require("mongoose");
const Post = require("./models/Post");

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));


const posts = [

{
title: "US influence in Middle East politics",
content: "The United States continues to play a major role in shaping Middle East geopolitics.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["USA","MiddleEast"]
},

{
title: "China expanding global power",
content: "China is increasing its geopolitical influence through trade and military presence.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["China","Power"]
},

{
title: "Russia strategy in Europe",
content: "Russia continues strategic moves affecting European security.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["Russia","Europe"]
},

{
title: "India rising in global politics",
content: "India is becoming an important player in international relations.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["India","Politics"]
},

//  changed here

{
title: "Iran Israel conflict in Middle East",
content: "Tension between Iran and Israel continues to affect Middle East geopolitics and global security.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["Iran","Israel","MiddleEast"]
},

{
title: "NATO security expansion",
content: "NATO expansion affects global military balance.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["NATO","Security"]
},

{
title: "South China Sea dispute",
content: "Multiple countries involved in territorial disputes in the sea.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["Sea","China"]
},

{
title: "Sanctions and global politics",
content: "Economic sanctions are used as political tools.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["Sanctions","Economy"]
},

{
title: "Border conflicts around the world",
content: "Border disputes remain major geopolitical problems.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["Border","War"]
},

{
title: "Energy politics and oil control",
content: "Oil and gas resources influence global politics.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["Oil","Energy"]
},

{
title: "Global alliances changing",
content: "Countries forming new alliances in modern geopolitics.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["Alliance","World"]
},

{
title: "Cyber war between nations",
content: "Cyber attacks becoming part of geopolitical conflict.",
category: "69b3b978537ce657eb416434",
author: "69b30d3039857449b4f988d9",
tags: ["Cyber","War"]
}

];


async function seed() {

    try {

        await Post.insertMany(posts);

        console.log("GeoPolitics posts inserted");

        mongoose.disconnect();

    } catch (err) {
        console.log(err);
    }

}

seed();