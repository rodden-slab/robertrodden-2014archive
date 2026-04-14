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
<title>Communication</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<% 
Dim adoCon            'Holds the Database Connection Object
Dim rsUpdateEntry   'Holds the recordset for the record to be updated
Dim strSQL             'Holds the SQL query to query the database

Set adoCon = Server.CreateObject("ADODB.Connection")

'Set an active connection to the Connection object using a DSN-less connection
adoCon.Open "DRIVER={Microsoft Access Driver (*.mdb)}; DBQ=" & Server.MapPath("/Events/FGM2006/SCOT/QATQ.mdb")

'Create an ADO recordset object
Set rsUpdateEntry = Server.CreateObject("ADODB.Recordset")

'Initialise the strSQL variable with an SQL statement to query the database
strSQL = "SELECT Data.* FROM Data WHERE ID='" & session("Login") &"'"

'Set the cursor type we are using so we can navigate through the recordset
rsUpdateEntry.CursorType = 2

'Set the lock type so that the record is locked by ADO when it is updated
rsUpdateEntry.LockType = 3

'Open the recordset with the SQL query
rsUpdateEntry.Open strSQL, adoCon

'Update the record in the recordset

rsUpdateEntry.Fields("CARE1") = Request.Form("C1")
rsUpdateEntry.Fields("CARE2") = Request.Form("C2")
rsUpdateEntry.Fields("CARE3") = Request.Form("C3")
rsUpdateEntry.Fields("CARE4") = Request.Form("C4")
rsUpdateEntry.Fields("CARE5") = Request.Form("C5")
rsUpdateEntry.Fields("CARE6") = Request.Form("C6")
rsUpdateEntry.Fields("CARE7") = Request.Form("C7")
rsUpdateEntry.Fields("CARE8") = Request.Form("C8")
rsUpdateEntry.Fields("CARE9") = Request.Form("C9")

'Write the updated recordset to the database
rsUpdateEntry.Update

'Reset server objects
rsUpdateEntry.Close
Set rsUpdateEntry = Nothing
Set adoCon = Nothing


%>
</head>

<body>
<!-- ImageReady Slices (Untitled-1) -->
<form method="post" action="integrity.asp" onSubmit="POST">
  <table width="700" border="0" align="center" cellpadding="0" cellspacing="0">
    <tr>
      <td background="images/scot1.gif"><table width="700" border="0" align="center" cellpadding="0" cellspacing="0" id="Table_01">
        <tr>
          <td rowspan="2" align="left" valign="top"><img src="images/QATQ_01.gif" width="95" height="110" alt=""></td>
          <td height="35" align="left" valign="top"><img src="images/QATQ_02.gif" width="315" height="35" alt=""></td>
          <td align="left" valign="top"><img src="images/QATQ_03.gif" width="290" height="35" alt=""></td>
        </tr>
        <tr>
          <td colspan="2" align="left" valign="top"><table width="100%" border="0" cellspacing="0" cellpadding="8">
            <tr>
              <td><span class="style8"><br>
                Instructions: Please check the position between each adjective pair that best describes an athletic trainer's <strong><u>communication</u></strong>.</span></td>
            </tr>
          </table></td>
        </tr>
      </table>
          <table width="700" border="0" align="center" cellpadding="2" cellspacing="0">
            <tr>
              <td><table width="100%" border="0" cellspacing="0" cellpadding="0">
                  <tr>
                    <td><div align="center" class="style9"><u>COMMUNICATION</u></div></td>
                  </tr>
                  <tr>
                    <td>&nbsp;</td>
                  </tr>
                  <tr>
                    <td><table border="0" align="center" cellpadding="2" cellspacing="0">
                        <tr>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="right" class="style8">Vague</p></td>
                          <td width="300" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="center" class="style7">
                              <input name="C10" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C10" type="radio" value="7">
                          </p></td>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p class="style8">Expressive</p></td>
                        </tr>
                        <tr>
                          <td width="150" valign="middle" class="style1"><p align="right" class="style8">Attentive</p></td>
                          <td width="300" valign="middle" class="style1"><p align="center" class="style7">
                              <input name="C11" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C11" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C11" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C11" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C11" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C11" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C11" type="radio" value="7">
                          </p></td>
                          <td width="150" valign="middle" class="style1"><p class="style8">Distant</p></td>
                        </tr>
                        <tr>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="right" class="style8">Confident</p></td>
                          <td width="300" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="center" class="style7">
                              <input name="C12" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C12" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C12" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C12" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C12" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C12" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C12" type="radio" value="7">
                          </p></td>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p class="style8">Insecure</p></td>
                        </tr>
                        <tr>
                          <td width="150" valign="middle" class="style1"><p align="right" class="style8">Explainable</p></td>
                          <td width="300" valign="middle" class="style1"><p align="center" class="style7">
                              <input name="C13" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C13" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C13" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C13" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C13" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C13" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C13" type="radio" value="7">
                          </p></td>
                          <td width="150" valign="middle" class="style1"><p class="style8">Incoherent</p></td>
                        </tr>
                        <tr>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="right" class="style8">Ignores</p></td>
                          <td width="300" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="center" class="style7">
                              <input name="C14" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C14" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C14" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C14" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C14" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C14" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C14" type="radio" value="7">
                          </p></td>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p class="style8">Listens</p></td>
                        </tr>
                        <tr>
                          <td width="150" valign="middle" class="style1"><p align="right" class="style8">Articulate</p></td>
                          <td width="300" valign="middle" class="style1"><p align="center" class="style7">
                              <input name="C15" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C15" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C15" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C15" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C15" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C15" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C15" type="radio" value="7">
                          </p></td>
                          <td width="150" valign="middle" class="style1"><p class="style8">Unintelligible</p></td>
                        </tr>
                        <tr>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="right" class="style8">Literate</p></td>
                          <td width="300" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="center" class="style7">
                              <input name="C16" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C16" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C16" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C16" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C16" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C16" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C16" type="radio" value="7">
                          </p></td>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p class="style8">Uninformed </p></td>
                        </tr>
                        <tr>
                          <td width="150" valign="middle" class="style1"><p align="right" class="style8">Adaptable</p></td>
                          <td width="300" valign="middle" class="style1"><p align="center" class="style7">
                              <input name="C17" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C17" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C17" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C17" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C17" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C17" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C17" type="radio" value="7">
                          </p></td>
                          <td width="150" valign="middle" class="style1"><p class="style8">Inflexible</p></td>
                        </tr>
                        <tr>
                          <td valign="middle" bgcolor="#EAF1FF" class="style1"><p align="right" class="style8">Intolerant</p></td>
                          <td valign="middle" bgcolor="#EAF1FF" class="style1"><p align="center" class="style7">
                              <input name="C18" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C18" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C18" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C18" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C18" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C18" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C18" type="radio" value="7">
                          </p></td>
                          <td valign="middle" bgcolor="#EAF1FF" class="style1"><p class="style8">Tolerant</p></td>
                        </tr>
                        <tr>
                          <td valign="middle" class="style1"><p align="right" class="style8">Composed</p></td>
                          <td valign="middle" class="style1"><p align="center" class="style7">
                              <input name="C19" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C19" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C19" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C19" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C19" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C19" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C19" type="radio" value="7">
                          </p></td>
                          <td valign="middle" class="style1"><p class="style8">Ruffled</p></td>
                        </tr>
                        <tr>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="right" class="style8">Poised</p></td>
                          <td width="300" valign="middle" bgcolor="#EAF1FF" class="style1"><p align="center" class="style7">
                              <input name="C20" type="radio" value="1">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C20" type="radio" value="2">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C20" type="radio" value="3">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C20" type="radio" value="4">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C20" type="radio" value="5">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C20" type="radio" value="6">
                              <img src="images/spacer.gif" width="10" height="4">
                              <input name="C20" type="radio" value="7">
                          </p></td>
                          <td width="150" valign="middle" bgcolor="#EAF1FF" class="style1"><p class="style8">Shaky</p></td>
                        </tr>
                      </table>
                        <p>&nbsp;</p></td>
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
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
                          <td width="25" class="style1"><img src="images/blue.gif" width="26" height="14"></td>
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
