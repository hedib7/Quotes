var qoute = [
    {'qoute':"Do Not Take Life Too Seriously. You Will Not Get Out A Live." , 
        'Auther': "--Elbert Hubbard"
    },
    {'qoute':"'The Best Revenge Is Massive Success" , 
        'Auther': "--Frank Sinatra"
    },
    {'qoute':"'You Miss 100% Of The Shorts You don't Take.'" , 
        'Auther': "--Wayne Gretzy"
    }
]

function getQoutes() {
    var num = Math.floor(Math.random()*qoute.length)
    console.log(num)

    document.getElementById("quote").innerHTML=qoute[num].qoute;
    document.getElementById("auther").innerHTML=qoute[num].Auther;
}