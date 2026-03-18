package llm

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"

	"github.com/sobresaliente/ronpa/backend/session"
)

const apiURL = "https://api.groq.com/openai/v1/chat/completions"
const model = "llama-3.3-70b-versatile"

type Client struct {
	apiKey string
	http   *http.Client
}

func NewClient(apiKey string) *Client {
	return &Client{apiKey: apiKey, http: &http.Client{}}
}

type message struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

type requestBody struct {
	Model       string    `json:"model"`
	Messages    []message `json:"messages"`
	Temperature float64   `json:"temperature"`
	MaxTokens   int       `json:"max_tokens"`
}

type choice struct {
	Message message `json:"message"`
}

type responseBody struct {
	Choices []choice `json:"choices"`
}

func (c *Client) Chat(systemPrompt string, history []session.Message, userMessage string) (string, error) {
	messages := make([]message, 0, len(history)+2)
	messages = append(messages, message{Role: "system", Content: systemPrompt})
	for _, msg := range history {
		messages = append(messages, message{Role: msg.Role, Content: msg.Content})
	}
	messages = append(messages, message{Role: "user", Content: userMessage})

	body := requestBody{
		Model:       model,
		Messages:    messages,
		Temperature: 0.9,
		MaxTokens:   300,
	}

	raw, err := json.Marshal(body)
	if err != nil {
		return "", fmt.Errorf("marshal: %w", err)
	}

	req, err := http.NewRequest("POST", apiURL, bytes.NewReader(raw))
	if err != nil {
		return "", fmt.Errorf("new request: %w", err)
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+c.apiKey)

	resp, err := c.http.Do(req)
	if err != nil {
		return "", fmt.Errorf("do request: %w", err)
	}
	defer resp.Body.Close()

	respBytes, err := io.ReadAll(resp.Body)
	if err != nil {
		return "", fmt.Errorf("read body: %w", err)
	}

	if resp.StatusCode != 200 {
		return "", fmt.Errorf("groq API error %d: %s", resp.StatusCode, string(respBytes))
	}

	var result responseBody
	if err := json.Unmarshal(respBytes, &result); err != nil {
		return "", fmt.Errorf("unmarshal: %w", err)
	}

	if len(result.Choices) == 0 {
		return "", fmt.Errorf("empty response from Groq")
	}

	return result.Choices[0].Message.Content, nil
}
