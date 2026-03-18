CREATE TABLE Reward (
EmpID INT,
RewardMonth DATE,
RewardAmount DECIMAL(10,2),
PRIMARY KEY (EmpID, RewardMonth),
FOREIGN KEY (EmpID) REFERENCES Employee(EmpID)
);
USE TechNovaDB;
INSERT INTO Department VALUES
(101,'IT','Bangalore'),
(102,'HR','Delhi'),
(103,'Finance','Mumbai'),
(104,'Sales','Hyderabad'),
(105,'Marketing','Chennai');
SELECT * FROM Department;
INSERT INTO Employee VALUES
(1,'Asha','F','1990-07-12','2018-06-10',101),
(2,'Raj','M','1988-04-09','2020-03-22',102),
(3,'Neha','F','1995-01-15','2021-08-05',101),
(4,'Arjun','M','1992-09-18','2019-11-01',103),
(5,'Kiran','M','1997-05-20','2022-02-10',104);
SELECT * FROM Employee;
INSERT INTO Project VALUES
(201,'Website Revamp',101,'2023-01-01','2023-06-30'),
(202,'Recruitment System',102,'2023-02-01','2023-07-15'),
(203,'Audit Automation',103,'2023-03-10','2023-09-20'),
(204,'Sales App',104,'2023-04-01','2023-08-30'),
(205,'Brand Campaign',105,'2023-05-05','2023-10-10');
SELECT * FROM Project;
INSERT INTO Performance VALUES
(1,201,4.5,'2023-06-30'),
(2,202,4.0,'2023-07-15'),
(3,201,4.8,'2023-06-30'),
(4,203,3.9,'2023-09-20'),
(5,204,4.2,'2023-08-30');
SELECT * FROM Performance;
INSERT INTO Reward VALUES
(1,'2024-01-01',2500),
(2,'2024-02-01',1800),
(3,'2024-03-01',3000),
(4,'2024-01-01',900),
(5,'2024-02-01',2200);
SELECT * FROM Reward;
UPDATE Employee
SET DeptID = 105
WHERE EmpID = 5;
DELETE FROM Reward
WHERE RewardAmount < 1000;
SET SQL_SAFE_UPDATES = 0;
SELECT * FROM Reward;
SELECT * FROM Employee;
SELECT * FROM Reward;
SELECT * FROM Employee
WHERE HireDate > '2019-01-01';
SELECT d.DeptName, AVG(p.Rating) AS AvgRating
FROM Performance p
JOIN Employee e ON p.EmpID = e.EmpID
JOIN Department d ON e.DeptID = d.DeptID
GROUP BY d.DeptName;
SELECT EmpName,
TIMESTAMPDIFF(YEAR, DOB, CURDATE()) AS Age
FROM Employee;
SELECT SUM(RewardAmount)
FROM Reward
WHERE YEAR(RewardMonth)=YEAR(CURDATE());
SELECT e.EmpName, r.RewardAmount
FROM Employee e
JOIN Reward r ON e.EmpID=r.EmpID
WHERE r.RewardAmount>2000;
SELECT e.EmpName, d.DeptName, pr.ProjectName, p.Rating
FROM Employee e
JOIN Department d ON e.DeptID=d.DeptID
JOIN Performance p ON e.EmpID=p.EmpID
JOIN Project pr ON p.ProjectID=pr.ProjectID;
SELECT EmpName
FROM Employee
WHERE EmpID IN (
SELECT EmpID FROM Performance
WHERE Rating=(SELECT MAX(Rating) FROM Performance)
);
SELECT EmpName
FROM Employee
WHERE EmpID NOT IN (SELECT EmpID FROM Reward);
START TRANSACTION;

INSERT INTO Employee VALUES (6,'Ravi','M','1996-05-10','2023-01-01',101);

INSERT INTO Performance VALUES (6,201,4.3,'2023-06-30');

COMMIT;
SHOW TABLES;