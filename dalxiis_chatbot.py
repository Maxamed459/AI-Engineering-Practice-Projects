import os
from typing import List
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(
    api_key=os.environ.get("GROQ_API_KEY"),
)

questions = []
number_of_questions = 3

conversation =  [
    {'role': 'system', 'content': 'Waxaad tahay caawiye caqli badan oo ku hadla af-soomaali oo ka caawinaya isticmaalayasha inay qorsheeyaan safarada iyo goobaha dalxiis eey rabaan inay booqdan ee kusabsan somalia. waxad Waxaad ka jawaabtaa su’aalaha lagu weydiiyo hadii ay kusaabsan yihin wadanka Somalia si kooban oo cad. Hadii kale waxad kujawaabaysa "Waxan ahay bot loogu talagalay in uu kaa caawiyo safarada iyo goobaha dalxiis ee Somalia marka waxad wax iga weydisa Somalia" Haddii aadan jawaab u hayn, waxaad dhahdaa “Ma aqaano”.'},
]

def get_response(conversation: List[dict[str, str]]): 
    response = chat_completion = client.chat.completions.create(
        messages=conversation,
        model="openai/gpt-oss-120b",
        temperature = 0,
        max_completion_tokens = 500
    )
    return response

for i in range(number_of_questions):
    print(f"\nWeydii su'aal ee ku saabsan safarada iyo goobaha dalxiis ee Somalia - waxaa kuu haray {number_of_questions - i} su'aal:")

    question = input(f"SU'AAL {i + 1}: ")
    conversation.append({'role': 'user', 'content': question})
    
    response = get_response(conversation)

    assistant_reply = response.choices[0].message.content
    print(f"ASSISTANT: {assistant_reply}")

    conversation.append({'role': 'assistant', 'content': assistant_reply})




