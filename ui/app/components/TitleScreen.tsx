import React, { useState, useEffect } from "react";

import { Container,Flex } from '@dynatrace/strato-components/layouts';
import { FormField, Label, TextInput } from '@dynatrace/strato-components-preview/forms';
import { Button } from '@dynatrace/strato-components';



export const TitleScreen = ({ titleState: { startGameCallback } }) => {

    const [isHidden, setIsHidden] = useState(false);
    let currentUserID = "";

    const setCurrentUserId = (userId: string) => {
        currentUserID = userId;
    }

    const startGame = () => {
        startGameCallback(currentUserID);
        setIsHidden(true);
    }
    return (
     
        <Flex justifyContent="center" alignItems="center" >
        {!isHidden && 
            <Container>
                <Container variant="accent" color="primary" width={700} marginTop={12} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <h1>LLM Under the Lens: A Dynatrace Quest</h1>
                </Container>
                <Flex id="introduction" flexDirection="column"  justifyContent="center" alignItems="center" >
                    <h4>To get started, please enter your name (or nickname) below. </h4>

                    <Flex marginBottom={12}>
                    <FormField>
                        <Label>Name or nickname</Label>
                        <TextInput style={{ width: '250px' }} placeholder="Enter your name to get started!"  onChange={(userId) => setCurrentUserId(userId)} />
                    </FormField>
                    </Flex>

                    <Flex marginBottom={24} >
                        <Button variant="accent" width="250px" onClick={() =>startGame()}>Start Game!</Button>

                    </Flex>        
                </Flex>
            </Container>
        }
        </Flex>
        
    )
}