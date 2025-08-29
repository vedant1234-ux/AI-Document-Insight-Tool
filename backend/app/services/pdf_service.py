import PyPDF2
import json
from collections import Counter
import re
from typing import Tuple, List, Optional
import logging

logger = logging.getLogger(__name__)

class PDFService:
    """Service for PDF processing and text analysis"""
    
    @staticmethod
    def extract_text_from_pdf(file_path: str) -> str:
        """Extract text content from PDF file"""
        try:
            with open(file_path, 'rb') as file:
                pdf_reader = PyPDF2.PdfReader(file)
                text = ""
                
                for page in pdf_reader.pages:
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
                
                return text.strip()
        except Exception as e:
            logger.error(f"Error extracting text from PDF: {e}")
            raise Exception(f"Failed to extract text from PDF: {str(e)}")
    
    @staticmethod
    def analyze_word_frequency(text: str, top_n: int = 5) -> List[str]:
        """Analyze word frequency and return top N most frequent words"""
        try:
            # Clean and tokenize text
            # Remove special characters and convert to lowercase
            cleaned_text = re.sub(r'[^\w\s]', '', text.lower())
            
            # Split into words and filter out common stop words
            stop_words = {
                'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
                'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
                'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
                'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those',
                'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her',
                'us', 'them', 'my', 'your', 'his', 'her', 'its', 'our', 'their'
            }
            
            words = [word for word in cleaned_text.split() if word not in stop_words and len(word) > 2]
            
            # Count word frequencies
            word_counts = Counter(words)
            
            # Get top N most frequent words
            top_words = [word for word, count in word_counts.most_common(top_n)]
            
            return top_words
        except Exception as e:
            logger.error(f"Error analyzing word frequency: {e}")
            return []
    
    @staticmethod
    def process_pdf(file_path: str) -> Tuple[str, List[str]]:
        """Process PDF file and return extracted text and word frequency analysis"""
        try:
            # Extract text
            text = PDFService.extract_text_from_pdf(file_path)
            
            # Analyze word frequency
            top_words = PDFService.analyze_word_frequency(text)
            
            return text, top_words
        except Exception as e:
            logger.error(f"Error processing PDF: {e}")
            raise Exception(f"Failed to process PDF: {str(e)}")

