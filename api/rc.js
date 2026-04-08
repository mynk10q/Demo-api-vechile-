export default async function handler(req, res) {
  try {
    const rc = req.query.rc;

    if (!rc) {
      return res.status(400).json({
        success: false,
        message: "RC parameter required"
      });
    }

    const payload = {
      regNo: rc.toUpperCase(),
      sessionid: Date.now().toString()
    };

    const response = await fetch(
      "https://api1.91wheels.com/api/v1/third/rc-detail",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Origin": "https://www.91wheels.com",
          "Referer": "https://www.91wheels.com/"
        },
        body: JSON.stringify(payload)
      }
    );

    const data = await response.json();

    return res.status(200).json({
      success: true,
      rc: rc.toUpperCase(),
      data: data
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
}
