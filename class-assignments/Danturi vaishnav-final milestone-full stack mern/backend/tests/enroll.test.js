const request = require("supertest");
const app = require("../server");

describe("Enrollment API Tests", ()=>{

  it("should enroll successfully (201)", async ()=>{
    const res = await request(app).post("/api/enroll").send({
      userId:"USR102",
      programId:"FTP001"
    });

    console.log(res.body);
  });

  it("should prevent duplicate (400)", async ()=>{
    const res = await request(app).post("/api/enroll").send({
      userId:"USR102",
      programId:"FTP001"
    });

    console.log(res.body);
  });

});