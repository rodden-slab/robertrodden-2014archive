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
strPSAREA = Replace(strPSAREA, "'", "''") 
strNATA = Request.form("NATA")
strDEGREE = Request.form("degree")
strDEGREE = Replace(strDEGREE, "'", "''") 
session("Login") = strID
Session.Timeout=60

sSQL = "INSERT INTO Data (ID, DOB, SEX, YEARS, PRISET, PRISET2, NATADIST, HIDEGRE) VALUES ('" & strID & "', '" & strDOB & "', '" & strSex & "', '" & strYears & "', '" & strPS & "', '" & strPSAREA & "', '" & strNATA & "','" & strDEGREE & "')"

Set conn = Server.CreateObject("ADODB.Connection")

conn.Open "Provider=Microsoft.Jet.OLEDB.4.0; Data Source=" & Server.MapPath("/home/faculty/sraab/pulic_html/QATQ/QATQ.mdb")
conn.Execute(sSQL)	

conn.Close
Set conn = Nothing 
%>
</head>

<body>
<!-- ImageReady Slices (Untitled-1) -->
<form method="post" action="care.asp" onSubmit="POST">
  <table width="700" height="440" border="0" align="center" cellpadding="0" cellspacing="0">
    <tr>
      <td valign="top" background="images/scot1.gif"><table width="700" border="0" align="center" cellpadding="0" cellspacing="0" id="Table_01">
        <tr>
          <td rowspan="2" align="left" valign="top"><img src="images/QATQ_01.gif" width="95" height="110" alt=""></td>
          <td height="35" align="left" valign="top"><img src="images/QATQ_02.gif" width="315" height="35" alt=""></td>
          <td align="left" valign="top"><%
IF session("Login") = ("") then Response.Redirect("session_ended.asp")
%></td>
        </tr>
        <tr>
          <td colspan="2" align="left" valign="top"><table width="100%" border="0" cellspacing="0" cellpadding="8">
            <tr>
              <td><span class="style8"><br>
                Instructions: The following sections will require you to check a position between each adjective pair. The orientating descriptor is underlined above the section. A <strong><u>sample</u></strong> is provided below. Please check the position between this adjective pair that best describes the sample.</span></td>
            </tr>
          </table></td>
        </tr>
      </table>
          <table width="700" border="0" align="center" cellpadding="2" cellspacing="0">
            <tr>
              <td><table width="100%" border="0" cellspacing="0" cellpadding="0">
                  <tr>
                    <td><div align="center" class="style9"><u>SAMPLE</u></div></td>
                  </tr>
                  <tr>
                    <td>&nbsp;</td>
                  </tr>
                  <tr>
                    <td><table border="0" align="center" cellpadding="2" cellspacing="0">
                        <tr>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="right" class="style8">Good</p></td>
                          <td width="300" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="center" class="style7">
                              <input name="C10" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="4" checked="checked">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="7">
                          </p></td>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p class="style8">Bad</p></td>
                        </tr>
                      </table>
                        <p> </p></td>
                  </tr>
              </table></td>
            </tr>
            <tr>
              <td><div align="center">
                  <input name="submit" type="submit" id="submit" value="Next">
                </div>
                  <br></td>
            </tr>
            <tr>
              <td><table width="500" border="0" align="right" cellpadding="0" cellspacing="0">
                  <tr>
                    <td><div align="right">Progress:<img src="images/spacer.gif" width="10" height="4"> </div></td>
                    <td width="200"><table width="200" border="0" align="center" cellpadding="0" cellspacing="0">
                        <tr>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14" /></td>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14" /></td>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/grey.gif" width="26" height="14"></td>
                        </tr>
                    </table></td>
                    <td width="25">&nbsp;</td>
                  </tr>
              </table></td>
            </tr>
        </table></td>
    </tr>
  </table>
</form>
<!-- End ImageReady Slices -->

</body>
</html>
