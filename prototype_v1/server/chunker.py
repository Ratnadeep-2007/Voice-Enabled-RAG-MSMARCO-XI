import re
from typing import List, Dict, Any

class AdaptiveChunker:
    """
    Adaptive sentence-aware chunker for MSMARCO-XI corpus processing.
    PRD Section 11: Sentence-aware + adaptive token-length + metadata-aware chunking.
    """
    def __init__(self, target_token_len: int = 64, overlap_sentences: int = 1):
        self.target_token_len = target_token_len
        self.overlap_sentences = overlap_sentences

    def split_sentences(self, text: str) -> List[str]:
        # Simple sentence splitter handling standard punctuation and Indic sentence stops (।, ?)
        sentences = re.split(r'(?<=[.!?।])\s+', text)
        return [s.strip() for s in sentences if s.strip()]

    def chunk_document(self, doc_id: str, text: str, language: str = "multilingual", source: str = "MSMARCO-XI") -> List[Dict[str, Any]]:
        sentences = self.split_sentences(text)
        if not sentences:
            return []

        chunks = []
        current_sentences = []
        current_token_count = 0
        chunk_index = 1

        for sentence in sentences:
            sentence_tokens = len(sentence.split())
            if current_sentences and (current_token_count + sentence_tokens > self.target_token_len):
                chunk_text = " ".join(current_sentences)
                chunks.append({
                    "chunk_id": f"{doc_id}_chk_{chunk_index}",
                    "document_id": doc_id,
                    "language": language,
                    "source": source,
                    "position": chunk_index,
                    "token_count": current_token_count,
                    "text": chunk_text
                })
                chunk_index += 1
                # Retain overlap sentences
                current_sentences = current_sentences[-self.overlap_sentences:]
                current_token_count = sum(len(s.split()) for s in current_sentences)

            current_sentences.append(sentence)
            current_token_count += sentence_tokens

        if current_sentences:
            chunk_text = " ".join(current_sentences)
            chunks.append({
                "chunk_id": f"{doc_id}_chk_{chunk_index}",
                "document_id": doc_id,
                "language": language,
                "source": source,
                "position": chunk_index,
                "token_count": current_token_count,
                "text": chunk_text
            })

        return chunks
