import {Box,Text} from "ink";
import { useSnapshot } from "valtio";
import { uiStore } from "./ui.store.ts";
import { Alert,ConfirmInput } from "@inkjs/ui";
import { styleText } from "node:util";

export function Approval(){
    // 该组件用于询问用户是否允许调用工具
    // 返回一个提醒框组件
    const snap = useSnapshot(uiStore);
    const approval = snap.approval;

    if(!approval){return null;}

    return <Box flexDirection="column" gap={1}>
        <Alert
        variant={"warning"}
        title={styleText("yellowBright",`${approval.toolName}`)}>
            Do you want to approve this tool call?
        </Alert>
        <Text color={"yellowBright"}>
            <ConfirmInput 
            submitOnEnter
            onConfirm={()=>{approval.resolve(true)}}
            onCancel={()=>{approval.resolve(false)}}
            />{""}
            (Press "y" for approve, "n" for reject)
        </Text>
    </Box>
}