const fetcher = async (url:string) => {
  const res = await fetch(url);

  // Check if the status code is 200-299
  if (!res.ok) { // !res.ok checks if status is not in the 200-299 range
    // If not, create an error and throw it
    const error = new Error('An error occurred while fetching the data.', {
      cause: res.status
    });
    // Attach extra info to the error object.
    throw error; 
  }

  return res.json();
};

export default fetcher;