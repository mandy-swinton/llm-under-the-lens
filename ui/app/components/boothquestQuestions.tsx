export const intro = {
    intro: `Ah shoot. You're covering for a friend who took an early afternoon to make tee time. You totally owe him because of the one time you overslept after a concert, and he took over your executive presentation.
            His boss is messaging him saying the Business KPI dashboard is showing red. And red is a bad color! You gotta figure out why, and quick! 
            Click into the linked dashboard and use the link below the graphics to drill down into the issue!`
}

export const questionOne = {
    id: 1, 
    title: "1 - Failing Step",
    question: 'Which step in the Business Flow is causing the deviation in the business KPI?',
    answer: "Offer sent to Turtle",
    answerOptions: [
        "Offer sent to Turtle",
        "Documents uploaded",
        "Manual checks",
        "Internal review"
    ],
       output: "That's it! That's the failing step. Now you just need to figure out what is causing it so we can fix it!"
}

export const questionTwo = {
    id: 2, 
    title: "2 - Business Exception",
    question: 'Use the KPI drill down at the top of the screen to drill down on the Errors to find out the technical root cause. Look for any problems summaries that Dynatrace auto created. Which back-end entity is causing the issue?',
    answer: "com.dynatrace.demo.DemoApplication",
    answerOptions: [
        "com.dynatrace.were.still.using.java",
        "com.dynatrace.turtles.Forever",
        "com.dynatrace.demo.DemoApplication",
        "com.dynatrace.com.dynatrace"
    ],
    output: "That's right! It's that one service!"    
}

export const questionThree = {
    id: 3, 
    title: "3 - Culprit",
    question: 'These errors don\'t suddenly happen, something must have changed! Open the entity details and see what Events have happened! Someone else to blame for this would be nice. Who authorised the change?',
    answer: "Michelangelo Lagoon",
    answerOptions: [
        "Myrtle Turtle",
        "Michelangelo Lagoon",
        "Sheldon Green",
        "Crush Shell"
    ],
    output: "That's right! Classic Lagoon!"    
}

export const questionFour = {
    id: 4, 
    title: "4 - Resolution",
    question: 'Alright! Now that you know who caused the change. What are you going to do next?',
    answer: "Alert the deployment team and tell the boss everything is taken care of",
    answerOptions: [
        "Burn down your computer",
        "Quit and never return",
        "Hide in the supply closet",
        "Alert the deployment team and tell the boss everything is taken care of"
    ],
    output: "Woohoo! You did it!"    
}

