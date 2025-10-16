import { Groq } from 'groq-sdk';
import { dotenvConfig } from '../config/env';

const groq = new Groq({
  apiKey: dotenvConfig.groqApiKey as string
});

export async function getGroqChatCompletion(messages: any) {
    return groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: messages.prompt,
        },
      ],
      model: "llama-3.1-8b-instant",
    });
  }

export const chatCompletionStream = async (messages: any, res: any) => {
    console.log(messages.prompt);
    
    // Set headers for Server-Sent Events
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Cache-Control'
    });

    try {
      const stream = await groq.chat.completions.create({
        messages: [
          {
            role: "system",
            content: `You are a helpful assistant. When replying, output valid JSON with exactly two keys:
{
  "answer": "<the user-facing answer>",
  "reasoning": "<a short, 1–3 sentence explanation of the approach or justification — do NOT reveal internal chain-of-thought or token-level reasoning>"
}
Make sure the JSON is the only output.`
          },
          {
            role: "user",
            content: messages.prompt,
          },
        ],
        model: "llama-3.1-8b-instant",
        stream: true,
      });

      let fullResponse = '';
      let reasoning = '';
      let answer = '';
      let phase: 'reasoning' | 'answer' | 'complete' = 'reasoning';

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          fullResponse += content;
          
          // Try to parse JSON when we have complete response
          try {
            const jsonMatch = fullResponse.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
              const jsonStr = jsonMatch[0];
              const parsed = JSON.parse(jsonStr);
              
              if (parsed.reasoning && phase === 'reasoning') {
                reasoning = parsed.reasoning;
                phase = 'answer';
                // Send reasoning phase completion
                res.write(`data: ${JSON.stringify({ 
                  type: 'reasoning_complete', 
                  reasoning, 
                  done: false 
                })}\n\n`);
              }
              
              if (parsed.answer && phase === 'answer') {
                answer = parsed.answer;
                phase = 'complete';
                // Send answer
                res.write(`data: ${JSON.stringify({ 
                  type: 'answer', 
                  content: answer, 
                  done: false 
                })}\n\n`);
                break;
              }
            }
          } catch (parseError) {
            // Continue streaming if JSON is incomplete
            continue;
          }
          
          // Send raw content for thinking phase
          if (phase === 'reasoning') {
            res.write(`data: ${JSON.stringify({ 
              type: 'thinking', 
              content, 
              done: false 
            })}\n\n`);
          }
        }
      }

      // Send final completion signal
      res.write(`data: ${JSON.stringify({ 
        type: 'complete', 
        reasoning, 
        answer, 
        done: true 
      })}\n\n`);
      res.end();
    } catch (error) {
      console.error('Streaming error:', error);
      res.write(`data: ${JSON.stringify({ error: 'Streaming failed', done: true })}\n\n`);
      res.end();
    }
  }

