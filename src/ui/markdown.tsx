import dedent from 'dedent';
import { marked } from 'marked';
import { markedTerminal } from 'marked-terminal';
import {Text}from "ink";

marked.use(markedTerminal()as any);

export function Markdown({children,isStreaming}:{children:string,isStreaming:boolean}){
    const text = marked.parse(dedent(children));
    return <Text dimColor={isStreaming}>{text}</Text>
}