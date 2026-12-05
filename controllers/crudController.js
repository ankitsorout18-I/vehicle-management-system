const createCrudController = (Model, populate = "") => {

    // CREATE
    const create = async (req, res) => {
        try {
            const record = await Model.create(req.body);

            res.status(201).json({
                message: "Record created successfully",
                data: record
            });

        } catch (error) {
            res.status(400).json({
                message: "Unable to create record",
                error: error.message
            });
        }
    };

    // GET ALL
    const getAll = async (req, res) => {
        try {
            let query = Model.find();

            if (populate) {
                query = query.populate(populate);
            }

            const records = await query.sort({ createdAt: -1 });

            res.status(200).json({
                count: records.length,
                data: records
            });

        } catch (error) {
            res.status(500).json({
                message: "Unable to fetch records",
                error: error.message
            });
        }
    };

    // GET BY ID
    const getById = async (req, res) => {
        try {
            let query = Model.findById(req.params.id);

            if (populate) {
                query = query.populate(populate);
            }

            const record = await query;

            if (!record) {
                return res.status(404).json({
                    message: "Record not found"
                });
            }

            res.status(200).json({ data: record });

        } catch (error) {
            res.status(400).json({
                message: "Invalid ID",
                error: error.message
            });
        }
    };

    // UPDATE
    const update = async (req, res) => {
        try {
            const record = await Model.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );

            if (!record) {
                return res.status(404).json({
                    message: "Record not found"
                });
            }

            res.status(200).json({
                message: "Record updated successfully",
                data: record
            });

        } catch (error) {
            res.status(400).json({
                message: "Unable to update record",
                error: error.message
            });
        }
    };

    // DELETE
    const remove = async (req, res) => {
        try {
            const record = await Model.findByIdAndDelete(req.params.id);

            if (!record) {
                return res.status(404).json({
                    message: "Record not found"
                });
            }

            res.status(200).json({
                message: "Record deleted successfully"
            });

        } catch (error) {
            res.status(400).json({
                message: "Unable to delete record",
                error: error.message
            });
        }
    };

    return {
        create,
        getAll,
        getById,
        update,
        remove
    };
};

module.exports = createCrudController;