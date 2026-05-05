export const intro = {
    intro: `Your company spun up a wonderful LLM chat bot to help customers get travel information. It's all set up so it should just work. Right? ...Right?
            Maybe you should check.
            Click into the linked dashboard to see how Dynatrace is observing the chat bot's performance!`
}

export const questionOne = {
    id: 1, 
    title: "1 - Customer Feedback",
    question: 'The Chatbot has the option to submit a thumbs up or down after each interaction. We\'ve compiled a tile showing the ratio of negative to positive feedback.  In the last 24 hours, does the ratio reflect poor, concerning, or good performance?',
    answer: "Poor - Red",
    answerOptions: [
        "Good - Green",
        "Concerning - Yellow",
        "Poor - Red"
    ],
       output: "Yikes! That's a ton of negative responses. Let's figure out why there are so many negatives!",
       emailLine:"Dear Website Team,\nI am writing to inform you about an issue with our LLM chat bot that is affecting customer satisfaction."
}

export const questionTwo = {
    id: 2, 
    title: "2 - Output Investigation",
    question: 'Since there are so much negative feedback, let\'s see what the bot is actually saying. Find the table showing the LLM Outputs and see what the most common response is.',
    answer: "I'm designed to be your personal travel advisor! ...",
    answerOptions: [
        "Visit Bali for wind sports like kite and windsurfing...",
        "Top sights to see in Prague: ...",
        "San Francisco, known for the Golden Gate Bridge...",
        "I'm designed to be your personal travel advisor! ..."
    ],
    output: "Hey! That's what the model says when it doesn't know the answer. Let's see why it's confused!",
    emailLine: "We have found that the bot is not helping users."  
}

export const questionThree = {
    id: 3, 
    title: "3 - Culprit",
    question: 'Look for the table showing the improper prompts. What is the pattern in the incorrect prompts that is causing the model to be confused?',
    answer: "Irrelevant Questions",
    answerOptions: [
        "Improper Language",
        "Irrelevant Questions",
        "Bad Formatting",
        "Nonsensical Locations"
    ],
    output: "Weird that our users are asking about Shakespeare. We've got to be more clear about what our bot can help with.",
    emailLine: "That's because the users are confused about what the bot can help with."
}

export const questionFour = {
    id: 4, 
    title: "4 - Resolution",
    question: 'We should submit a ticket to our website team to make it more clear this is a travel advisor bot. In order to get our ticket prioritized, let\'s figure out how much this is costing us. Use the Phrase variable on the top of the dashboard to filter the outputs. The Analysis tiles at the bottom of the dashboard will use that to populate. Pick the closest answer.',
    answer: "1000",
    answerOptions: [
        "100",
        "500",
        "1000",
        "5000"
    ],
    output: "Yikes! There goes our company Pizza budget for the month...",
    emailLine: "That is costing us like 1000+ dollars a day. Could we remove the Shakespeare theming from the website please?\nBest, \n A concerned Dynatrace Quest Player"
};

