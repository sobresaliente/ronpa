package session

import (
	"crypto/rand"
	"fmt"
	"sync"
)

type Message struct {
	Role    string // "user" or "model"
	Content string
}

type Store struct {
	mu       sync.RWMutex
	sessions map[string][]Message
}

func NewStore() *Store {
	return &Store{sessions: make(map[string][]Message)}
}

func (s *Store) NewID() string {
	b := make([]byte, 8)
	rand.Read(b)
	return fmt.Sprintf("%x", b)
}

func (s *Store) Get(id string) []Message {
	s.mu.RLock()
	defer s.mu.RUnlock()
	msgs := s.sessions[id]
	cp := make([]Message, len(msgs))
	copy(cp, msgs)
	return cp
}

func (s *Store) Append(id string, msg Message) {
	s.mu.Lock()
	defer s.mu.Unlock()
	history := s.sessions[id]
	history = append(history, msg)
	// Keep last 20 messages to avoid huge Gemini requests
	if len(history) > 20 {
		history = history[len(history)-20:]
	}
	s.sessions[id] = history
}
