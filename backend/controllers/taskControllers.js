const Task = require("../models/Task");

//create
exports.createTask = async (req, res) => {
    try{
const task = await Task.create(req.body);
res.status(201).json({
    message: "task ceated successfully",
    data: task
});
    }catch{
res.status(500).json({ error: "failed to create task" 
}
);
    }
};

//read
exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find(); 
        res.status(201).json({
            success: true,              
            message: "Tasks fetched",
            data: tasks               
        });
    } catch (err) {
        res.status(500).json({ 
            success: false, 
            message: "Server Error" 
        });
    }
};


//update
exports.updateTask = async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );
        res.status(200).json({
            success: true,
            message: "Task Updated",
            data: updatedTask
        });
    } catch (err) {
        res.status(500).json({ 
            success: false, 
            message: "Failed to update task" 
        });
    }
};




// Delete Task
exports.deleteTask = async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);

        res.status(200).json({ 
            success: true,
            message: "Task deleted successfully"
        });
    } catch (err) {
        res.status(500).json({ 
            success: false, 
            message: "Failed to delete task" 
        });
    }
};