"""
Vector Store using ChromaDB + HuggingFace embeddings (free, no API key needed)
"""
import os
from typing import List, Dict
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma
from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter

import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from data.resumes import resumes

CHROMA_PATH = os.path.join(os.path.dirname(__file__), "..", "chroma_db")


def get_embeddings():
    """Free local embeddings — no API key needed."""
    return HuggingFaceEmbeddings(
        model_name="all-MiniLM-L6-v2",
        model_kwargs={"device": "cpu"},
        encode_kwargs={"normalize_embeddings": True}
    )


def create_resume_documents(resumes: List[Dict]) -> List[Document]:
    """Convert resume dicts into LangChain Documents."""
    documents = []
    for resume in resumes:
        # Skills document
        documents.append(Document(
            page_content=f"""Resume: {resume['title']}
Summary: {resume['summary']}
Languages: {', '.join(resume['skills']['languages'])}
Frameworks: {', '.join(resume['skills']['frameworks'])}
Tools: {', '.join(resume['skills']['tools'])}
Cloud: {', '.join(resume['skills']['cloud'])}
Specializations: {', '.join(resume['skills']['specializations'])}
Certifications: {', '.join(resume['certifications'])}""",
            metadata={"resume_id": resume["id"], "title": resume["title"],
                      "section": "skills", "source": "anonymized_resume_database"}
        ))

        # Experience document
        exp_list = []
        for exp in resume['experience']:
            exp_list.append(f"- {exp['role']} at {exp['company']} ({exp['duration']}): {exp['description']}")
        documents.append(Document(
            page_content=f"Resume: {resume['title']}\nExperience:\n" + "\n".join(exp_list),
            metadata={"resume_id": resume["id"], "title": resume["title"],
                      "section": "experience", "source": "anonymized_resume_database"}
        ))

        # Education & Projects document
        edu_list = [f"{e['degree']} from {e['institution']} ({e['year']})" for e in resume['education']]
        documents.append(Document(
            page_content=f"""Resume: {resume['title']}
Education: {', '.join(edu_list)}
Projects: {', '.join(resume['projects'])}
Specializations: {', '.join(resume['skills']['specializations'])}""",
            metadata={"resume_id": resume["id"], "title": resume["title"],
                      "section": "education_projects", "source": "anonymized_resume_database"}
        ))
    return documents


def get_or_create_vector_store(_api_key: str = "") -> Chroma:
    """Get existing or create new ChromaDB vector store."""
    embeddings = get_embeddings()

    if os.path.exists(CHROMA_PATH) and os.listdir(CHROMA_PATH):
        print("Loading existing vector store...")
        return Chroma(
            persist_directory=CHROMA_PATH,
            embedding_function=embeddings,
            collection_name="resumes"
        )

    print("Creating new vector store from resume data...")
    os.makedirs(CHROMA_PATH, exist_ok=True)

    documents = create_resume_documents(resumes)
    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
    split_docs = splitter.split_documents(documents)
    print(f"Created {len(split_docs)} chunks from {len(resumes)} resumes")

    vector_store = Chroma.from_documents(
        documents=split_docs,
        embedding=embeddings,
        persist_directory=CHROMA_PATH,
        collection_name="resumes"
    )
    print("Vector store ready!")
    return vector_store


def get_retriever(_api_key: str = "", k: int = 4):
    """Get similarity search retriever."""
    return get_or_create_vector_store().as_retriever(
        search_type="similarity",
        search_kwargs={"k": k}
    )
