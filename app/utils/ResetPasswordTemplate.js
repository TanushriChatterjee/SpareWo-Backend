const resetPasswordTemplate = (fullname, resetToken) => `
<html>
<head>
  <style> 
  body{
    background-color: #0F1235;
  }
  img{
    width: 170px;
    height: 88px;
  }
  .card {
    width: 400px;
    margin: 0 auto;
    padding: 20px;
    border: 1px solid #ccc;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    background-color: white;
  }

  .card-header {
    text-align: center;
    font-size: 24px;
  }

  .card-body {
    text-align: center;
    font-size: 14px;
  }

  .card-footer {
    text-align: center;
    background-color: #F4A803;
    color: white;
    height: 37px;
  }

  .button {
    // background-color: #F4A803;
    color: #ffffff;
    padding: 10px 20px;
    border: none;
    cursor: pointer;
    text-align:center
  }
  </style>
</head>
<body>

<div class="card">
<div class="card-header">
  <img src="https://staging.sparewo.ikshudigital.com/uploads/image.png" alt="logo">
  <h3>Reset Your Password</h3>
</div>
<div class="card-body">
  <p>Hello, ${fullname}!</p>
      <p>You have requested to reset your password for your account. To reset your password, please click the following link:</p>

</div>
<div class="card-footer" >
  <a href="https://staging.sparewoui.ikshudigital.com/newpassword.html?token=${resetToken}" class="button">Click here to reset</a>
</div>
</div>
</body>
</html>`;

module.exports = resetPasswordTemplate;
