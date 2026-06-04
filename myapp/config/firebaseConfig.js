// Store project metadata for endpoint interpolation
export const firebaseConfig = {
  projectId: "petadoption-43874",
  apiKey: "AIzaSyCkfasgxdxeCgu0yw-_BFVAXclApXJdOmA", 
};

// Base REST path targeting document root resources
export const firestoreEndpoint = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`;
