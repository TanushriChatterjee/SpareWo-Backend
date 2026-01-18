const db = require('../../../../config/database');

async function createBlog(body) {
    try {
        await db.blog.create(body);
        return { status: 201, msg: "Blog created successfully" };
    } catch (error) {
        return { status: 500, msg: error.message };
    }
}

async function fetchBlogs() {
    try {
        const blogs = await db.blog.findAll({
            attributes: ['id', 'blogImg', 'title', 'description']
        });

        const defaultValues = getDefaultBlogValues();
        blogs.forEach(blog => {
            Object.keys(blog.dataValues).forEach(key => {
                if (blog[key] === null) {
                    blog[key] = defaultValues[key];
                }
            });
        });

        if (!blogs) {
            return { status: 404, msg: "Blogs not found", data: [] }
        }
        return { status: 200, msg: "Blogs fetched successfully", baseImgUrl: "https://staging.sparewo.ikshudigital.com/uploads/", data: blogs };
    } catch (error) {
        return { status: 500, msg: error.message, data: [] }
    }
}

function getDefaultBlogValues() {
    return {
        title: "",
        blogImg: "",
        description: "",
    };
}

module.exports = { createBlog, fetchBlogs };