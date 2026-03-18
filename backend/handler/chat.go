package handler

import (
	"encoding/json"
	"net/http"

	"github.com/sobresaliente/ronpa/backend/llm"
	"github.com/sobresaliente/ronpa/backend/prompt"
	"github.com/sobresaliente/ronpa/backend/session"
)

type ChatRequest struct {
	SessionID string `json:"session_id"`
	Message   string `json:"message"`
}

type ChatResponse struct {
	Reply     string `json:"reply"`
	SessionID string `json:"session_id"`
}

func Chat(store *session.Store, ai *llm.Client) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var req ChatRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, "invalid request", http.StatusBadRequest)
			return
		}
		if req.Message == "" {
			http.Error(w, "message is required", http.StatusBadRequest)
			return
		}

		sessionID := req.SessionID
		if sessionID == "" {
			sessionID = store.NewID()
		}

		history := store.Get(sessionID)

		reply, err := ai.Chat(prompt.Monokuma, history, req.Message)
		if err != nil {
			http.Error(w, "failed to get response: "+err.Error(), http.StatusInternalServerError)
			return
		}

		store.Append(sessionID, session.Message{Role: "user", Content: req.Message})
		store.Append(sessionID, session.Message{Role: "assistant", Content: reply})

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(ChatResponse{Reply: reply, SessionID: sessionID})
	}
}
