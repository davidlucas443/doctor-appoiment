import { Container, Greeting, GreetingTitle, GreetingSpam, GreetingText, GreetingAvatar } from "./style"

export const Home = () => {
    return (
        <Container>
            <Greeting>
                <GreetingTitle>
                     <GreetingSpam>Hello,</GreetingSpam>
                    <GreetingText>Hi James</GreetingText>
                </GreetingTitle>
                <GreetingAvatar source={require('../../assets/greetings-avatar.png')} />
            </Greeting>
        </Container>
    
    )
}