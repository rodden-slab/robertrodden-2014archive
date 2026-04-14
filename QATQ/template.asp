<%@LANGUAGE="VBSCRIPT" CODEPAGE="1252"%>
<html>
<link rel="STYLESHEET" type="text/css" href="style.css">
<script language="JavaScript" type="text/JavaScript">
<!--



function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}
//-->
</script>
<head>
<title>Sample</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<%
strSpace = " "
strDash = "/"
strID = now() & strSpace & Request.form("DOB1") & strDash & Request.form("DOB2") & strDash & Request.form("DOB3")
strDOB = Request.form("DOB1") & strDash & Request.form("DOB2") & strDash & Request.form("DOB3")
strSex = Request.form("sex")
strYears = Request.form("years")
strPS = Request.form("ps")
strPSAREA = Request.form("psarea")
strNATA = Request.form("NATA")
strDEGREE = Request.form("degree")

sSQL = "INSERT INTO Data (ID, DOB, SEX, YEARS, PRISET, PRISET2, NATADIST, HIDEGRE) VALUES ('" & strID & "', '" & strDOB & "', '" & strSex & "', '" & strYears & "', '" & strPS & "', '" & strPSAREA & "', '" & strNATA & "','" & strDEGREE & "')"

Set conn = Server.CreateObject("ADODB.Connection")

conn.Open "Provider=Microsoft.Jet.OLEDB.4.0; Data Source=" & Server.MapPath("/Events/FGM2006/SCOT/QATQ.mdb")
conn.Execute(sSQL)	

conn.Close
Set conn = Nothing 
%>
</head>

<body>
</body>
</html>
