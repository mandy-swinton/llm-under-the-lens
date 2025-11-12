import { Button } from "@dynatrace/strato-components";
import { Container,Flex } from "@dynatrace/strato-components/layouts";
import { Strong } from "@dynatrace/strato-components/typography";

import React from "react";

import { useTypeWriter } from "./TypeWriter";

export const EmailContainer = ({ emailState: { to, body, prevBody, emailCallback, isFinish }}) => {
    let animatedBody = "";
    if (body !== "") {
        var partToAnimate = body.slice(prevBody.length);
        animatedBody = useTypeWriter(partToAnimate);
    }

    const sendEmail = () => {
        if (isFinish) {
            emailCallback();
        }
    }

    return (
        <div>
            <Container variant="accent" width={290} height={600} marginTop={12}  color="primary">
                <Container variant="default" width={250} marginTop={12} >
                    <Strong>To:</Strong> {to} 
                </Container>
                <Container variant="default" width={250} marginTop={12} >
                    <Strong>Subject:</Strong> Urgent: Chat Bot Issue Affecting Customer Satisfaction
                </Container>
                <Container variant="default" width={250} height={320} marginTop={12} style={{ whiteSpace: 'pre-wrap' }}>
                    {prevBody}
                    {animatedBody}
                </Container>
                <Container variant="default" width={250} marginTop={12} >
                    <Flex justifyContent="right">
                        <Button variant="accent" onClick={sendEmail}>Send Email</Button>
                    </Flex>
                </Container>
            </Container>

        </div>
    )
};
