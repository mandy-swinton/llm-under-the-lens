import React, { useState, useEffect } from "react";
import {
  FormField,
  Label,
  NumberInput,
  TextInput,
  Switch,
  SelectV2
} from '@dynatrace/strato-components-preview/forms';
import { Strong } from "@dynatrace/strato-components/typography";
import { Container, Flex } from "@dynatrace/strato-components/layouts";
import { Page, TitleBar } from '@dynatrace/strato-components-preview/layouts';
import { Heading, Paragraph } from "@dynatrace/strato-components/typography";
import { Button } from "@dynatrace/strato-components/buttons";
import Colors from "@dynatrace/strato-design-tokens/colors";
import { Form } from "react-router-dom";
import { EmailContainer } from "../components/EmailContainer";
import {TitleScreen} from "../components/TitleScreen";
import { trackingEventType, quizState } from "../components/types";
import { functions } from '@dynatrace-sdk/app-utils';
import { useSetUserAppState, useUserAppState, useAppState } from "@dynatrace-sdk/react-hooks";
import { ProgressCircle } from '@dynatrace/strato-components/content';
import { MessageContainer, Avatar } from '@dynatrace/strato-components-preview/content';
import { Modal } from '@dynatrace/strato-components-preview/overlays';
import {intro, questionOne, questionTwo, questionThree, questionFour } from "../components/boothquestQuestions";
import { businessEventsClient } from '@dynatrace-sdk/client-classic-environment-v2';
import { title } from "process";

export const DynatraceBoothQuest = () => {

  const { execute } = useSetUserAppState();

  const [currentQuizState, setQuizState] = useState<quizState>();




  const defaultQuizState = {
    "userId": null,
    "showUserIdInput": true,
    "showQuestionOne": false,
    "showQuestionTwo": false,
    "showQuestionThree": false,
    "showQuestionFour": false,
    "finish": false
  }   

  const { data, refetch } = useUserAppState({ key: 'quiz-state' });

  const createQuiz = () => {
    execute({
        "key": "quiz-state",
        "body": {
            "value": JSON.stringify(defaultQuizState)
        }    
    })    
  }



  const [currentUserId, setCurrentUserId] = useState("");

  const [answerOne, setAnswerOne] = useState("");
  const [answerOneResult, setAnswerOneResult] = useState("");

  const [answerTwo, setAnswerTwo] = useState("");
  const [answerTwoResult, setAnswerTwoResult] = useState("");

  const [answerThree, setAnswerThree] = useState("");
  const [answerThreeResult, setAnswerThreeResult] = useState("");

  const [answerFour, setAnswerFour] = useState("");
  const [answerFourResult, setAnswerFourResult] = useState("");
  const [displayTime, setDisplayTime] = useState("5:00");
  const [currentTime, setCurrentTime] = useState(300);
  const [score, setScore] = useState(0);

  const [modalState, setModalState] = useState(false);
  const [countdown, setCountdown]: any = useState(null);

  const sendEmail = () => {
    setModalState(true);
  }
  const [emailState, setEmailState] = useState({
    to: "the team",
    body: "",
    prevBody: "",
    emailCallback: sendEmail,
    isFinish: false
  })

  const startGameCallback = (userId: string) => {
    //setCurrentUserId(userId);
    startGame(userId);
  }

  const[titleState, setTitleState] = useState({
    startGameCallback: startGameCallback
  });

  let sMin = 5;
  let time = sMin * 60;
  
  const startGame = (userId: string) => {
    setScore(0);
    udpateQuiz(userId, false, true, false, false, false, false);
    //insertTrackingEvent("start", userId);
    const updateClock = () => {
        let min = Math.floor(time/60)
        let sec = time % 60
        const secString = sec < 10 ? '0'+sec : sec;
        setDisplayTime(min + ":" + secString);
        time--;
        setCurrentTime(time);
        min == 0 && sec == 0 ? clearInterval(countdown) : countdown;
    }
      let gameclock = setInterval(updateClock, 1000)
      setCountdown(gameclock);
  }

  const resetQuiz = () => {
    udpateQuiz(undefined, true, false, false, false, false, false);
    setScore(0);
    clearInterval(countdown);
    setDisplayTime("5" + ":" + "00");
  }
  
  const scoreEvent = () => {
    const currentScore = score;
    const newScore = score + currentTime; 
    setScore(newScore)
  }

  useEffect(() => {
    if (data) {
      setQuizState(JSON.parse(data.value))
    }

    else {
        createQuiz();
    }
  }, [data]);


  const footer = (
    <Button
      data-testid="open-modal-button"
      onClick={() => {setModalState(false); insertTrackingEvent(score, currentUserId)}}
      variant="emphasized"
    >
      Submit your score for THE GLORY!
    </Button>
  );  

  const insertTrackingEvent = (score: number, userId: string) => {
    // let input: trackingEventType = {
    //   id: userId,
    //   type: type,
    //   timestamp: Date.now()
    // }

    // const response = functions.call('send-tracking-event', {data: input}).then((res) => res.json());
    let scoreEvent = {
      'event.provider': 'dynatrace.quest',
      'event.type': 'booth.score',
      id: userId,
      score: score
    }

    businessEventsClient
      .ingest({
        body: scoreEvent,
        type: 'application/json; charset=utf-8',
      })
      .then(() => console.log('Event ingested'))
      .catch((e) => console.error('Failed to ingest event: ' + e));
  }

  const udpateQuiz = (userId, id, one, two,three, four, finish) => {
    console.log("Updating quiz for " + userId);
    execute({
      key: "quiz-state",
      body: {
        value: JSON.stringify({
          userId: userId,
          showUserIdInput: id,
          showQuestionOne: one,
          showQuestionTwo: two,
          showQuestionThree: three,
          showQuestionFour: four,
          finish: finish
        })
      }
    }).then(() => refetch()).then(() => {
      finishQuiz(finish)
    })
  }

  const finishQuiz = (finish) => {
    if(finish===true) {
      //setModalState(true);
      const tempState = emailState;
      tempState.isFinish = true;
      setEmailState(tempState);    
      clearInterval(countdown);
      setCountdown(null)


    }
    console.log("SCORE ", score)
  }

  const checkAnswer = (question, answer, userId) => {
    console.log("in check answer", answer, question, question.answer)
    console.log("userId:", userId)
    if(answer === question.answer) {
        console.log("in check answer right")
      if(question.id === 1) {
        console.log("question id 1")
        console.log(question.title, " answered correctly.");
        setAnswerOneResult("correct");
        udpateQuiz(userId, false, true, true, false, false, false);
        scoreEvent();
      }
      else if(question.id === 2) {
        console.log("Second question answered correctly.");
        setAnswerTwoResult("correct");
        udpateQuiz(userId, false, true, true, true, false, false);
        scoreEvent();
      }
      else if(question.id === 3) {
        console.log("Third question answered correctly.");
        setAnswerThreeResult("correct");
        udpateQuiz(userId, false, true, true, true, true, false);
        scoreEvent();
      }      
      else if(question.id === 4) {
        console.log("Fourth question answered correctly.");
        setAnswerFourResult("correct");
        udpateQuiz(userId, false, true, true, true, true, true);
        scoreEvent();
      }
      const tempState = emailState;
      tempState.prevBody = emailState.body;
      tempState.body = emailState.body  + question.emailLine + "\n\n";
      setEmailState(tempState);       
      //insertTrackingEvent(question.title + ".correct", userId);
    }
    else {
      if(question.id === 1) {
        setAnswerOneResult("incorrect");
      }
      else if(question.id === 2) {
        setAnswerTwoResult("incorrect");
      }
      else if(question.id === 3) {
        setAnswerThreeResult("incorrect");
      }
      else if(question.id === 4) {
        setAnswerFourResult("incorrect");
      }
      //insertTrackingEvent(question + ".incorrect", userId);
    }
  }


  return (
       
    <Page>
      <Page.Main>
        <TitleBar>
          {/* <TitleBar.Prefix><DynatraceSignetIcon /></TitleBar.Prefix> */}
          <TitleBar.Title>LLM Under the Lens: A Dynatrace Quest  </TitleBar.Title>
          <TitleBar.Subtitle>
            Play the Dynatrace Quest and find out what your chat bot is doing. 
          </TitleBar.Subtitle>
          <TitleBar.Suffix>
            <Flex flexDirection="row">
            {(currentQuizState?.userId!=undefined) && <Flex flexDirection="column" marginRight={8}>    <Avatar abbreviation="#1">
                <Avatar.Label>{currentQuizState.userId}</Avatar.Label>
                <Avatar.Subtitle>Proud Bot Observer</Avatar.Subtitle>
              </Avatar></Flex>}
            <Flex flexDirection="column" marginRight={8}>
               Score: {score}
            </Flex>
            <Flex flexDirection="column" marginRight={8}>
                {displayTime}
            </Flex>
            <Flex flexDirection="column">
            <Button variant="accent" onClick={() => resetQuiz()}>Reset</Button>
            </Flex>
            </Flex>
          </TitleBar.Suffix>
        </TitleBar>
        <TitleScreen titleState={titleState} />

        {data && 
        <Flex  flexDirection="row">
          <Flex flexDirection="column" >
            <Flex flexDirection="row">

                {(currentQuizState?.showUserIdInput==false) &&
                <Flex width={"100%"} flexDirection="column">
                  <Flex flexDirection="row">
                  <p> {intro.intro} </p>
                  </Flex>
                   <Flex flexDirection="row">

                    <p>Click into the <a href="https://dhu66396.apps.dynatrace.com/ui/apps/dynatrace.dashboards/dashboard/8bb10e58-ff9a-4cff-b93b-09d6a4760a7c#from=now%28%29-24h&to=now%28%29&tileIds=&vfilter_Phrase=bali" target="_blank">linked dashboard</a> and use the link below the graphics to drill down into the issue!</p>
                  </Flex>
                </Flex>
                }
            </Flex>
            <Flex flexDirection="row">
                <Flex flexDirection="column">

                  {(currentQuizState?.showQuestionOne) && 
                  <Flex flexDirection="row" width={"100%"}>
                  <Container variant="accent" color="primary" minWidth={600} width={"100%"} marginTop={12} id="question-1">
                    <h1>{questionOne.title}</h1>
                    {questionOne.question}

      
                    <Flex marginTop={8}>
                      {!currentQuizState.showQuestionTwo && 
                    <FormField>
                    <SelectV2 onChange={(answer: string) => setAnswerOne(answer)}>
                      <SelectV2.Trigger width="300px" />
                      <SelectV2.Content width="400px">
                        <SelectV2.Option value={questionOne.answerOptions[0]}>{questionOne.answerOptions[0]}</SelectV2.Option>
                        <SelectV2.Option value={questionOne.answerOptions[1]}>{questionOne.answerOptions[1]}</SelectV2.Option>
                        <SelectV2.Option value={questionOne.answerOptions[2]}>{questionOne.answerOptions[2]}</SelectV2.Option>
                        <SelectV2.Option value={questionOne.answerOptions[3]}>{questionOne.answerOptions[3]}</SelectV2.Option>
                      </SelectV2.Content>
                    </SelectV2>
                    </FormField> 
                    } 
                    {!currentQuizState.showQuestionTwo && 
                      <FormField>
                      <Flex>
                          <Button onClick={() => checkAnswer(questionOne, answerOne, currentQuizState?.userId)} variant="accent" >Check answer</Button>
                        </Flex>    
                      </FormField>   
                      }
                    </Flex>

                    {(answerOneResult=="incorrect") && 
                      <Flex marginTop={12} flexDirection="column" width={"100%"}>
                      <MessageContainer variant="warning">
                        <MessageContainer.Prefix />
                        <MessageContainer.Title>
                          Incorrect answer!
                        </MessageContainer.Title>
                      </MessageContainer>
                      </Flex>
                      }

                      {(currentQuizState.showQuestionTwo) && 
                      <Flex marginTop={12} flexDirection="column">
                      <MessageContainer variant="success">
                        <MessageContainer.Prefix />
                        <MessageContainer.Title>
                          {questionOne.output}
                        </MessageContainer.Title>
                      </MessageContainer>
                      </Flex>
                      }                       
                  </Container>
                  </Flex>
                  }

                  {(currentQuizState?.showQuestionTwo) && 
                  
                  <Flex flexDirection="row" width={"100%"}>
                <Container variant="accent" color="primary" width={"100%"} minWidth={600} marginTop={12}  id="question-2">
                  <h1>{questionTwo.title}</h1>
                    {questionTwo.question}

                  <Flex marginTop={8}>
                  {!currentQuizState.showQuestionThree && 
                  <FormField>
                  <SelectV2 onChange={(answer: string) => setAnswerTwo(answer)}>
                    <SelectV2.Trigger width="300px" />
                    <SelectV2.Content width="400px">
                      <SelectV2.Option value={questionTwo.answerOptions[0]}>{questionTwo.answerOptions[0]}</SelectV2.Option>
                      <SelectV2.Option value={questionTwo.answerOptions[1]}>{questionTwo.answerOptions[1]}</SelectV2.Option>
                      <SelectV2.Option value={questionTwo.answerOptions[2]}>{questionTwo.answerOptions[2]}</SelectV2.Option>
                      <SelectV2.Option value={questionTwo.answerOptions[3]}>{questionTwo.answerOptions[3]}</SelectV2.Option>
                    </SelectV2.Content>
                  </SelectV2>
                  </FormField> 
                  }
                  {!currentQuizState.showQuestionThree && 
                    <FormField>
                    <Flex>
                        <Button variant="accent" onClick={() => checkAnswer(questionTwo, answerTwo, currentQuizState?.userId)}>Check answer</Button>
                      </Flex>    
                    </FormField> 
                    }         
                  </Flex>
                  

                  {(answerTwoResult=="incorrect") && 
                      <Flex marginTop={12} flexDirection="column" width={"100%"}>
                      <MessageContainer variant="warning">
                        <MessageContainer.Prefix />
                        <MessageContainer.Title>
                          Incorrect answer!
                        </MessageContainer.Title>
                      </MessageContainer>
                      </Flex>
                      }

                      {(currentQuizState.showQuestionThree) && 
                      <Flex marginTop={12} flexDirection="column">
                      <MessageContainer variant="success">
                        <MessageContainer.Prefix />
                        <MessageContainer.Title>
                          {questionTwo.output}
                        </MessageContainer.Title>
                      </MessageContainer>
                      </Flex>
                      }  


                </Container>
                </Flex>
                }

                {(currentQuizState?.showQuestionThree) && 
                  <Flex flexDirection="row" width={"100%"}>
                  <Container variant="accent" color="primary" minWidth={600} width={"100%"} marginTop={12} id="question-3">
                    <h1>{questionThree.title}</h1>
                    {questionThree.question}

      
                    <Flex marginTop={8}>
                      {!currentQuizState.showQuestionFour && 
                    <FormField>
                    <SelectV2 onChange={(answer: string) => setAnswerThree(answer)}>
                      <SelectV2.Trigger width="300px" />
                      <SelectV2.Content width="400px">
                        <SelectV2.Option value={questionThree.answerOptions[0]}>{questionThree.answerOptions[0]}</SelectV2.Option>
                        <SelectV2.Option value={questionThree.answerOptions[1]}>{questionThree.answerOptions[1]}</SelectV2.Option>
                        <SelectV2.Option value={questionThree.answerOptions[2]}>{questionThree.answerOptions[2]}</SelectV2.Option>
                        <SelectV2.Option value={questionThree.answerOptions[3]}>{questionThree.answerOptions[3]}</SelectV2.Option>
                      </SelectV2.Content>
                    </SelectV2>
                    </FormField> 
                    } 
                    {!currentQuizState.showQuestionFour && 
                      <FormField>
                      <Flex>
                          <Button onClick={() => checkAnswer(questionThree, answerThree, currentQuizState?.userId)} variant="accent" >Check answer</Button>
                        </Flex>    
                      </FormField>   
                      }
                    </Flex>

                    {(answerThreeResult=="incorrect") && 
                      <Flex marginTop={12} flexDirection="column" width={"100%"}>
                      <MessageContainer variant="warning">
                        <MessageContainer.Prefix />
                        <MessageContainer.Title>
                          Incorrect answer!
                        </MessageContainer.Title>
                      </MessageContainer>
                      </Flex>
                      }

                      {(currentQuizState.showQuestionFour) && 
                      <Flex marginTop={12} flexDirection="column">
                      <MessageContainer variant="success">
                        <MessageContainer.Prefix />
                        <MessageContainer.Title>
                          {questionThree.output}
                        </MessageContainer.Title>
                      </MessageContainer>
                      </Flex>
                      }                       
                  </Container>
                  </Flex>
                  }

                   {(currentQuizState?.showQuestionFour) && 
                  <Flex flexDirection="row" width={"100%"}>
                  <Container variant="accent" color="primary" width={"100%"} minWidth={600} marginTop={12} id="question-4">
                    <h1>{questionFour.title}</h1>
                    {questionFour.question}

      
                    <Flex marginTop={8}>
                      {!currentQuizState.finish && 
                    <FormField>
                    <SelectV2 onChange={(answer: string) => setAnswerFour(answer)}>
                      <SelectV2.Trigger width="300px" />
                      <SelectV2.Content width="500px" >
                        <SelectV2.Option value={questionFour.answerOptions[0]}>{questionFour.answerOptions[0]}</SelectV2.Option>
                        <SelectV2.Option value={questionFour.answerOptions[1]}>{questionFour.answerOptions[1]}</SelectV2.Option>
                        <SelectV2.Option value={questionFour.answerOptions[2]}>{questionFour.answerOptions[2]}</SelectV2.Option>
                        <SelectV2.Option value={questionFour.answerOptions[3]}>{questionFour.answerOptions[3]}</SelectV2.Option>
                      </SelectV2.Content>
                    </SelectV2>
                    </FormField> 
                    } 
                    {!currentQuizState.finish && 
                      <FormField>
                      <Flex>
                          <Button onClick={() => checkAnswer(questionFour, answerFour, currentQuizState?.userId)} variant="accent" >Check answer</Button>
                        </Flex>    
                      </FormField>   
                      }
                    </Flex>

                    {(answerFourResult=="incorrect") && 
                      <Flex marginTop={12} flexDirection="column" width={"100%"}>
                      <MessageContainer variant="warning">
                        <MessageContainer.Prefix />
                        <MessageContainer.Title>
                          Incorrect answer!
                        </MessageContainer.Title>
                      </MessageContainer>
                      </Flex>
                      }

                      {(currentQuizState.finish) && 
                      <Flex marginTop={12} flexDirection="column">
                      <MessageContainer variant="success">
                        <MessageContainer.Prefix />
                        <MessageContainer.Title>
                          {questionFour.output}
                        </MessageContainer.Title>
                      </MessageContainer>
                      </Flex>
                      }                       
                  </Container>
                  </Flex>
                  
                  }
                </Flex>
                 {(currentQuizState?.showUserIdInput==false) &&
                  <Flex className="emailFlexContainer" flexDirection="column" marginBottom={24}>
                    <EmailContainer emailState={emailState} />
                  </Flex>
        }
              </Flex>


                <Modal
                  title="Congratulations!"
                  show={modalState}
                  footer={footer}
                  onDismiss={() => setModalState(false)}
                  dismissible={false}
                >
                  <Paragraph>
                    You have saved the Turtles and will now be entered into the prize draw, nice one.
                  </Paragraph>
                </Modal>
              </Flex>
            </Flex>
         }    
      </Page.Main>
    </Page>
  );
};
