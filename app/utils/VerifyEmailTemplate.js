const verifyEmailTemplate = (fullname, token) => `
<html>
  <head>
    <style> 
      body {
        background-color: #0F1235;
      }
      img {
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
        color: #ffffff;
        padding: 10px 20px;
        border: none;
        cursor: pointer;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="card-header">
        <img src="https://staging.sparewo.ikshudigital.com/uploads/image.png" alt="logo">
        <h3>Verify Your Email Address</h3>
      </div>
      <div class="card-body">
        <p>Hello, ${fullname}!</p>
        <p>Please verify that you want to use this as your Spare Wo email address</p>
      </div>
      <div class="card-footer">
        <a href="https://staging.sparewo.ikshudigital.com/merchant/verify-account?token=${token}" class="button">Verify My Email</a>
      </div>
    </div>
  </body>
</html>
`;

module.exports = verifyEmailTemplate;
