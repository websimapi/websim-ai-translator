const inputText = document.getElementById('inputText');
const targetLanguageSelect = document.getElementById('targetLanguage');
const translateButton = document.getElementById('translateButton');
const outputText = document.getElementById('outputText');
const statusMessage = document.getElementById('statusMessage');

translateButton.addEventListener('click', async () => {
    const textToTranslate = inputText.value.trim();
    const targetLanguage = targetLanguageSelect.value;

    if (!textToTranslate) {
        statusMessage.textContent = 'Please enter text to translate.';
        outputText.textContent = '';
        return;
    }

    translateButton.disabled = true;
    translateButton.textContent = 'Translating...';
    statusMessage.textContent = 'AI is translating...';
    outputText.textContent = ''; // Clear previous output

    try {
        const completion = await websim.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a highly accurate and helpful translation assistant. Translate the user's text into the specified target language. Provide only the translated text, without any additional explanations or conversational filler. Do not include the original text in your response."
                },
                {
                    role: "user",
                    content: `Translate the following text into ${targetLanguage}:\n\n"${textToTranslate}"`
                }
            ],
            // Using a lower temperature encourages more deterministic and less creative responses,
            // which is generally good for translation accuracy.
            temperature: 0.2,
            // Limit the response length to prevent overly verbose outputs, focusing on the translation.
            max_tokens: 500,
        });

        const translatedContent = completion.content.trim();
        if (translatedContent) {
            outputText.textContent = translatedContent;
            statusMessage.textContent = 'Translation complete!';
        } else {
            outputText.textContent = 'No translation received. Please try again or rephrase.';
            statusMessage.textContent = 'Translation failed to return content.';
        }

    } catch (error) {
        console.error('Translation error:', error);
        outputText.textContent = 'Error: Could not translate the text. Please check your input and try again.';
        statusMessage.textContent = 'An error occurred during translation.';
    } finally {
        translateButton.disabled = false;
        translateButton.textContent = 'Translate';
    }
});

