import React, { useState, useEffect } from "react";
import {
  FormField,
  Label,
  NumberInput,
  TextInput,
  Switch,
  SelectV2
} from '@dynatrace/strato-components-preview/forms';
import { Container, Flex } from "@dynatrace/strato-components/layouts";
import { Page, TitleBar } from '@dynatrace/strato-components-preview/layouts';
import { Heading, Paragraph } from "@dynatrace/strato-components/typography";
import { Button } from "@dynatrace/strato-components/buttons";
import Colors from "@dynatrace/strato-design-tokens/colors";
import { Form } from "react-router-dom";
import { trackingEventType, quizState } from "../components/types";
import { functions } from '@dynatrace-sdk/app-utils';
import { useSetUserAppState, useUserAppState, useAppState } from "@dynatrace-sdk/react-hooks";
import { ProgressCircle } from '@dynatrace/strato-components/content';
import { correctAnswers } from "../components/answers";
import { MessageContainer, Avatar } from '@dynatrace/strato-components-preview/content';
import { Modal } from '@dynatrace/strato-components-preview/overlays';

export const DynatraceQuest = () => {

  const { execute } = useSetUserAppState();

    const defaultQuizState: quizState = {
    "userId": "",
    "showUserIdInput": true,
    "showQuestionOne": false,
    "showQuestionTwo": false,
    "showQuestionThree": false,
    "showQuestionFour": false,
    "finish": false
  }   

  const [currentQuizState, setQuizState] = useState<quizState>(defaultQuizState);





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

  useEffect(() => {
    if (data) {
      setQuizState(JSON.parse(data.value))
    }

    else {
        createQuiz();
    }
  }, [data]);

  const [modalState, setModalState] = useState(false);
  const footer = (
    <Button
      data-testid="open-modal-button"
      onClick={() => setModalState(false)}
      variant="emphasized"
    >
      Accept ALL the glory!
    </Button>
  );  

  const insertTrackingEvent = (type: string, userId: string) => {
    let input: trackingEventType = {
      id: userId,
      type: type,
      timestamp: Date.now()
    }

    const response = functions.call('send-tracking-event', {data: input}).then((res) => res.json());
  }

  const udpateQuiz = (userId, id, one, two, finish) => {
    console.log("Updating quiz for " + userId);
    execute({
      key: "quiz-state",
      body: {
        value: JSON.stringify({
          userId: userId,
          showUserIdInput: id,
          showQuestionOne: one,
          showQuestionTwo: two,
          finish: finish
        })
      }
    }).then(() => refetch()).then(() => finishQuiz(finish))
  }

  const finishQuiz = (finish) => {
    if(finish==true) {
      setModalState(true);
    }
  }

  const checkAnswer = (question, answer, userId) => {
    if(answer == correctAnswers[question]) {
      if(question == "first") {
        console.log("First question answered correctly.");
        setAnswerOneResult("correct");
        udpateQuiz(userId, false, true, true, false);
      }
      if(question == "second") {
        console.log("Second question answered correctly.");
        setAnswerTwoResult("correct");
        udpateQuiz(userId, false, true, true, true);
      }      
      insertTrackingEvent(question + ".correct", userId);
    }
    else {
      if(question == "first") {
        setAnswerOneResult("incorrect");
      }
      if(question == "second") {
        setAnswerTwoResult("incorrect");
      }
      insertTrackingEvent(question + ".incorrect", userId);
    }
  }

  return (
    <Page>
      <Page.Main>
        <TitleBar>
          {/* <TitleBar.Prefix><DynatraceSignetIcon /></TitleBar.Prefix> */}
          <TitleBar.Title>Save the Turtles </TitleBar.Title>
          <TitleBar.Subtitle>
            Play the Dynatrace Quest and earn a high score. 
          </TitleBar.Subtitle>
          <TitleBar.Suffix>
            <Flex flexDirection="row">
            {(currentQuizState?.userId!=undefined) && <Flex flexDirection="column" marginRight={8}>    <Avatar abbreviation="#1">
                <Avatar.Label>{currentQuizState.userId}</Avatar.Label>
                <Avatar.Subtitle>Saviour of the Turtles</Avatar.Subtitle>
              </Avatar></Flex>}
            <Flex flexDirection="column">
            <Button variant="accent" onClick={() => udpateQuiz(undefined, true, false, false, false)}>Reset</Button>
            </Flex>
            </Flex>
          </TitleBar.Suffix>
        </TitleBar>

        {!data && <ProgressCircle />}
        {data && 
        <Flex width={"100%"} flexDirection="column">
              {/* {JSON.parse(data!.value).showUserIdInput &&   */}
              {(currentQuizState?.showUserIdInput) && 
                <Flex id="introduction" flexDirection="column">
                <h4>To get started, please enter your name (or nickname) below. </h4>

                <Flex marginBottom={12}>
                <FormField>
                  <Label>Name or nickname</Label>
                  <TextInput style={{ width: '250px' }} placeholder="Enter your name to get started!"  onChange={(userId) => setCurrentUserId(userId)} />
                </FormField>
                </Flex>

                <Flex marginBottom={24} >
                <Button variant="accent" width="250px" onClick={() => {udpateQuiz(currentUserId, false, true, false, false); insertTrackingEvent("start", currentUserId) }}>Let's go!</Button>

                </Flex>        
                </Flex>
                }
        

                  {(currentQuizState?.showQuestionOne) && 
                  <Flex flexDirection="row" width={"100%"}>
                  <Container variant="minimal" width={500} marginTop={12} id="question-1">
                    <h1>1 - Where is the issue?</h1>
                    Identify where in the Business Flow people are hitting errors. 

      
                    <Flex marginTop={8}>
                      {!currentQuizState.showQuestionTwo && 
                    <FormField>
                    <SelectV2 onChange={(answer: string) => setAnswerOne(answer)}>
                      <SelectV2.Trigger width="200px" />
                      <SelectV2.Content >
                        <SelectV2.Option value="personal-details">Personal details</SelectV2.Option>
                        <SelectV2.Option value="documents-uploaded">Documents uploaded</SelectV2.Option>
                        <SelectV2.Option value="course-selection">Course selection</SelectV2.Option>
                        <SelectV2.Option value="offer-sent">Offer sent to Turtle</SelectV2.Option>
                        <SelectV2.Option value="offer-accepted">Offer accepted</SelectV2.Option>
                      </SelectV2.Content>
                    </SelectV2>
                    </FormField> 
                    } 
                    {!currentQuizState.showQuestionTwo && 
                      <FormField>
                      <Flex>
                          <Button onClick={() => checkAnswer("first", answerOne, currentQuizState?.userId)} variant="accent" >Check answer</Button>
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
                          Correct answer!
                        </MessageContainer.Title>
                      </MessageContainer>
                      </Flex>
                      }                       
                  </Container>
                  </Flex>
                  }

                  {(currentQuizState?.showQuestionTwo) && 
                  
                  <Flex flexDirection="row" width={"100%"}>
                <Container variant="minimal" width={500} marginTop={12}  id="question-2">
                  <h1>2 - What is the issue?</h1>
                  Discover what specifically is the issue stopping users progressing. 

                  <Flex marginTop={8}>
                  {!currentQuizState.finish && 
                  <FormField>
                  <SelectV2 onChange={(answer: string) => setAnswerTwo(answer)}>
                    <SelectV2.Trigger width="200px" />
                    <SelectV2.Content>
                      <SelectV2.Option value="salt-water">Salt water in server</SelectV2.Option>
                      <SelectV2.Option value="rusty-bucket">Rusty bucket has a hole</SelectV2.Option>
                      <SelectV2.Option value="tides-out">Tide is out</SelectV2.Option>
                    </SelectV2.Content>
                  </SelectV2>
                  </FormField> 
                  }
                  {!currentQuizState.finish && 
                    <FormField>
                    <Flex>
                        <Button variant="accent" onClick={() => checkAnswer("second", answerTwo, currentQuizState?.userId)}>Check answer</Button>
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

                      {(currentQuizState.finish) && 
                      <Flex marginTop={12} flexDirection="column">
                      <MessageContainer variant="success">
                        <MessageContainer.Prefix />
                        <MessageContainer.Title>
                          Correct answer!
                        </MessageContainer.Title>
                      </MessageContainer>
                      </Flex>
                      }  


                </Container>
                </Flex>
                }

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
         }      
      </Page.Main>
    </Page>
  );
};
