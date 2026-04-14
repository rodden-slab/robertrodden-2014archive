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
<title>Thank You!</title>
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

rsUpdateEntry.Fields("TDAY13") = Request.Form("V13")
rsUpdateEntry.Fields("TDAY14") = Request.Form("V14")
rsUpdateEntry.Fields("TDAY15") = Request.Form("V15")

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
<table width="700" border="0" align="center" cellpadding="0" cellspacing="0">
  <tr>
    <td background="images/scot1.gif"><table width="700" height="430" border="0" align="center" cellpadding="0" cellspacing="0" id="Table_01">
      <tr>
        <td rowspan="2" align="left" valign="top"><img src="images/QATQ_01.gif" width="95" height="110" alt="" /></td>
        <td height="35" align="left" valign="top"><img src="images/QATQ_02.gif" width="315" height="35" alt="" /></td>
        <td align="left" valign="top"><img src="images/QATQ_03.gif" width="290" height="35" alt="" /></td>
      </tr>
      <tr>
        <td colspan="2" align="left" valign="top"><table width="100%" border="0" cellspacing="0" cellpadding="12">
          <tr>
            <td class="style8"><br />
              Thank you for the time and effort you put forth completing the Quality Athletic Trainer Questionnaire. Your interest in contributing to the professional research base, pertaining to the description of a quality athletic trainer, is greatly appreciated. It is with great excitement that I look forward to compiling the collected data from professionals like yourself. <br />
              <br />
              Sincerely,<br />
              <br />
              Scot Raab MS, ATC <br />
              Principle Investigator </td>
          </tr>
        </table></td>
      </tr>
    </table>
        <table width="700" border="0" align="center" cellpadding="2" cellspacing="0">
          <tr>
            <td><br /></td>
          </tr>
      </table></td>
  </tr>
</table>
<!-- End ImageReady Slices -->

</body>
</html>
