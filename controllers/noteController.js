import notes from "../data/notes.js";

// GET /notes
export const getAllNotes = (req, res) => {
  res.status(200).json(notes);
};

// GET /notes/:id
export const getSingleNote = (req, res) => {
  const id = parseInt(req.params.id);

  const note = notes.find((note) => note.id === id);

  if (!note) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  res.status(200).json(note);
};

// POST /notes
export const createNote = (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const newNote = {
    id: notes.length > 0 ? notes[notes.length - 1].id + 1 : 1,
    title,
    content,
    createdAt: new Date().toISOString().split("T")[0],
  };

  notes.push(newNote);

  res.status(201).json({
    message: "Note created successfully",
    note: newNote,
  });
};

// PUT /notes/:id
export const updateNote = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;

  const note = notes.find((note) => note.id === id);

  if (!note) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  if (title) {
    note.title = title;
  }

  if (content) {
    note.content = content;
  }

  res.status(200).json({
    message: "Note updated successfully",
    note,
  });
};

// DELETE /notes/:id
export const deleteNote = (req, res) => {
  const id = parseInt(req.params.id);

  const index = notes.findIndex((note) => note.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  notes.splice(index, 1);

  res.status(200).json({
    message: "Note deleted successfully",
  });
};
