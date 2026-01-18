const blogService = require('../../../service/customer web/home/blogService');

async function createBlog(req, res) {
    try {
        const blogData = await req.body;
        const blogImage = req.files["blog_img"]?.[0];
        blogData.blogImg = blogImage ? blogImage.filename : null;
        const blogItem = await blogService.createBlog(blogData);
        res.status(blogItem.status).json(blogItem);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

async function fetchBlogs(req, res) {
    try {
        const blogItems =await blogService.fetchBlogs();
        res.status(blogItems.status).json(blogItems);
    } catch (error) {
        res.status(500).json({ status: 500, msg: error.message });
    }
}

module.exports = { createBlog, fetchBlogs };